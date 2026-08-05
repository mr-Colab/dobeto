// /api/notify-vip-status.js
// Vercel serverless function — deklanche pa admin-dashboard.html
// chak fwa yon admin apwouve oswa rejte yon demand peman VIP.
// Voye YON notifikasyon push pèsonèl (pa broadcast) bay sèlman
// itilizatè ki gen imel sa a, grasa external_id (OneSignal.login(email)
// deja fèt sou app.js lè moun konekte).
//
// Konfigirasyon Vercel:
//   Settings -> Environment Variables -> ajoute (si poko la):
//     VIP_NOTIFY_SECRET = <yon mo sekrè ou envante>
//   (ONESIGNAL_REST_API_KEY deja konfigire pou notify-new-title.js)
//
// Konfigirasyon nan admin-dashboard.html:
//   Paramèt -> "Kle sekrè notifikasyon VIP" -> mete menm valè a
//   ak VIP_NOTIFY_SECRET la.

const ONESIGNAL_APP_ID = '189b796b-a832-4682-bf5c-e500afc2db1d';
const SITE_URL = 'https://dobertoflix.com';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const expectedSecret = process.env.VIP_NOTIFY_SECRET;
  if (expectedSecret) {
    const gotSecret = req.headers['x-admin-secret'];
    if (gotSecret !== expectedSecret) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  try {
    const { email, status, plan } = req.body || {};
    if (!email || !status) {
      return res.status(400).json({ error: 'email ak status obligatwa' });
    }

    let title, body;
    if (status === 'approved') {
      title = '🎉 VIP Aktive!';
      body = plan
        ? `Kont ou vin VIP (${plan}) sou DOBERTO-FLIX! Gade san limit kounye a.`
        : 'Kont ou vin VIP sou DOBERTO-FLIX! Gade san limit kounye a.';
    } else if (status === 'rejected') {
      title = 'DOBERTO-FLIX';
      body = 'Demand VIP ou pa t apwouve. Verifye prèv peman ou epi eseye ankò, oswa kontakte sipò.';
    } else if (status === 'expiring_soon') {
      title = '⏳ VIP ap ekspire byento';
      body = plan
        ? `Abònman VIP ou (${plan}) ap ekspire byento. Renouvle l pou pa pèdi aksè a.`
        : 'Abònman VIP ou ap ekspire byento. Renouvle l pou pa pèdi aksè a.';
    } else {
      title = 'DOBERTO-FLIX';
      body = 'Gen yon chanjman sou kont VIP ou.';
    }

    const notifBody = {
      app_id: ONESIGNAL_APP_ID,
      include_aliases: { external_id: [email] },
      target_channel: 'push',
      headings: { en: title, fr: title },
      contents: { en: body, fr: body },
      url: `${SITE_URL}/?vip=1`,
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

    console.log('OneSignal VIP notif success:', JSON.stringify(oneSignalData));
    return res.status(200).json({ sent: true, oneSignalId: oneSignalData.id, recipients: oneSignalData.recipients });
  } catch (err) {
    console.error('notify-vip-status error:', err);
    return res.status(500).json({ error: err.message });
  }
}