// /api/notify-new-title.js
// Vercel serverless function — deklanche pa yon Supabase Database Webhook
// chak fwa yon ranje ajoute/mizajou nan tab "catalog" la.
// Li voye YON notifikasyon push OneSignal bay tout moun ki abòne
// lè yon nouvo fim/seri vin "published".
//
// ⚠️ SEKIRITE: OneSignal REST API Key la PA DWE janm parèt nan app.js
// oswa nan okenn kòd kliyan. Li dwe rete yon "Environment Variable"
// isit sou Vercel sèlman (server-side).
//
// Konfigirasyon Vercel:
//   Settings → Environment Variables → ajoute:
//     ONESIGNAL_REST_API_KEY = <REST API Key ou soti sou dashboard OneSignal>
//     SUPABASE_WEBHOOK_SECRET = <yon mo sekrè ou envante, opsyonèl men rekòmande>
//
// Konfigirasyon Supabase:
//   Database → Webhooks → Create a new hook
//     Table: catalog
//     Events: Insert  +  Update
//     Type: HTTP Request → POST
//     URL: https://TON-DOMÈN.vercel.app/api/notify-new-title
//     HTTP Headers: x-webhook-secret: <menm valè ak SUPABASE_WEBHOOK_SECRET>

const ONESIGNAL_APP_ID = '189b796b-a832-4682-bf5c-e500afc2db1d';
const SITE_URL = 'https://dobertoflix.com'; // ← chanje pou domèn reyèl ou a

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // ── Verifye sekrè a (si ou konfigire l sou Supabase) ──
  const expectedSecret = process.env.SUPABASE_WEBHOOK_SECRET;
  if (expectedSecret) {
    const gotSecret = req.headers['x-webhook-secret'];
    if (gotSecret !== expectedSecret) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  try {
    const payload = req.body || {};
    const type = payload.type; // 'INSERT' | 'UPDATE'
    const record = payload.record || {};
    const oldRecord = payload.old_record || {};

    // Kontni reyèl fim/seri a rete nan kolòn jsonb "data"
    const item = record.data || {};
    const oldItem = oldRecord.data || {};

    const isNowPublished = item.published !== false; // defo = piblik si pa presize
    const wasPublishedBefore = oldItem.published !== false;

    // Voye notifikasyon SÈLMAN:
    //  - lè se yon INSERT tou nèf ki deja "published"
    //  - OSWA lè se yon UPDATE ki fè yon tit pase soti "pa disponib" → "disponib"
    const shouldNotify =
      (type === 'INSERT' && isNowPublished) ||
      (type === 'UPDATE' && isNowPublished && !wasPublishedBefore);

    if (!shouldNotify) {
      return res.status(200).json({ skipped: true });
    }

    const title = item.title || item.name || 'Yon nouvo tit';
    const isSeries = (item.type === 'series' || item.media_type === 'tv');
    const kalite = isSeries ? 'Seri' : 'Fim';
    const posterUrl = item.poster_path
      ? (String(item.poster_path).startsWith('http')
          ? item.poster_path
          : `https://image.tmdb.org/t/p/w500${item.poster_path}`)
      : undefined;

    const notifBody = {
      app_id: ONESIGNAL_APP_ID,
      included_segments: ['Total Subscriptions'],
      headings: { en: 'DOBERTO-FLIX', fr: 'DOBERTO-FLIX' },
      contents: {
        en: `New ${kalite}: ${title} is now available!`,
        fr: `Nouvo ${kalite} disponib: ${title} 🎬`,
      },
      url: `${SITE_URL}/?play=${encodeURIComponent(item.id || '')}`,
      big_picture: posterUrl,
      chrome_web_image: posterUrl,
      web_buttons: [
        { id: 'watch', text: 'Gade kounye a', url: `${SITE_URL}/?play=${encodeURIComponent(item.id || '')}` },
      ],
    };

    const oneSignalRes = await fetch('https://onesignal.com/api/v1/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Authorization': `Key ${process.env.ONESIGNAL_REST_API_KEY}`,
      },
      body: JSON.stringify(notifBody),
    });

    const oneSignalData = await oneSignalRes.json();

    if (!oneSignalRes.ok) {
      console.error('OneSignal error:', oneSignalData);
      return res.status(502).json({ error: 'OneSignal request failed', details: oneSignalData });
    }

    console.log('OneSignal success:', JSON.stringify(oneSignalData));
    return res.status(200).json({ sent: true, oneSignalId: oneSignalData.id, recipients: oneSignalData.recipients });
  } catch (err) {
    console.error('notify-new-title error:', err);
    return res.status(500).json({ error: err.message });
  }
};
