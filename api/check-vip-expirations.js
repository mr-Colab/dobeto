// /api/check-vip-expirations.js
// Vercel serverless function — deklanche chak jou pa Vercel Cron
// (konfigire nan vercel.json). Li chèche tout itilizatè VIP ki gen
// vip_expires_at ki tonbe nan pwochen 3 jou yo, epi voye yo YON
// notifikasyon rapèl (yon sèl fwa — grasa tab vip_notify_log ki
// anpeche double envwa pou menm moun nan menm jou a).
//
// Konfigirasyon Vercel:
//   Settings -> Environment Variables -> ajoute (si poko la):
//     CRON_SECRET = <yon mo sekrè ou envante — Vercel voye l otomatikman
//                    nan header Authorization pou cron jobs li deklanche>
//   (SUPABASE_SERVICE_KEY ak ONESIGNAL_REST_API_KEY deja konfigire)

const SUPABASE_URL = 'https://sviymzflfhyvqlyxkabq.supabase.co';
const ONESIGNAL_APP_ID = '189b796b-a832-4682-bf5c-e500afc2db1d';
const SITE_URL = 'https://dobertoflix.com';

export default async function handler(req, res) {
  const authHeader = req.headers['authorization'];
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const now = new Date();
    const in3Days = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

    const listRes = await fetch(
      `${SUPABASE_URL}/rest/v1/vip_users?is_vip=eq.true&vip_expires_at=gte.${now.toISOString()}&vip_expires_at=lte.${in3Days.toISOString()}&select=email,vip_expires_at`,
      { headers: { apikey: process.env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_KEY}` } }
    );
    if (!listRes.ok) {
      const errBody = await listRes.text();
      throw new Error('Echèk lis VIP k ap ekspire (' + listRes.status + ') ' + errBody);
    }
    const expiring = await listRes.json();

    if (!expiring.length) {
      return res.status(200).json({ checked: true, count: 0 });
    }

    const todayKey = now.toISOString().slice(0, 10);

    let sentCount = 0;
    for (const user of expiring) {
      const logKey = `vip_expiring_${user.email}_${todayKey}`;

      const checkLog = await fetch(
        `${SUPABASE_URL}/rest/v1/vip_notify_log?notify_key=eq.${encodeURIComponent(logKey)}&select=id`,
        { headers: { apikey: process.env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_KEY}` } }
      );
      const existingLog = checkLog.ok ? await checkLog.json() : [];
      if (existingLog.length) continue;

      const notifBody = {
        app_id: ONESIGNAL_APP_ID,
        include_aliases: { external_id: [user.email] },
        target_channel: 'push',
        headings: { en: '⏳ VIP ap ekspire byento', fr: '⏳ VIP ap ekspire byento' },
        contents: {
          en: 'Abònman VIP ou ap ekspire nan mwens pase 3 jou. Renouvle l pou pa pèdi aksè a.',
          fr: 'Abònman VIP ou ap ekspire nan mwens pase 3 jou. Renouvle l pou pa pèdi aksè a.',
        },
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

      if (oneSignalRes.ok) {
        sentCount++;
        await fetch(`${SUPABASE_URL}/rest/v1/vip_notify_log`, {
          method: 'POST',
          headers: {
            apikey: process.env.SUPABASE_SERVICE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_KEY}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({ notify_key: logKey, email: user.email, sent_at: now.toISOString() }),
        }).catch(() => {});
      } else {
        console.error('OneSignal error pou', user.email, await oneSignalRes.text());
      }
    }

    return res.status(200).json({ checked: true, totalExpiring: expiring.length, sent: sentCount });
  } catch (err) {
    console.error('check-vip-expirations error:', err);
    return res.status(500).json({ error: err.message });
  }
}