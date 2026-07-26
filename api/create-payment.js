// api/create-payment.js — Kreye yon tranzaksyon FedaPay
// Vercel Serverless Function
// POST /api/create-payment  { email, name, currency }

const FEDAPAY_SECRET_KEY = process.env.FEDAPAY_SECRET_KEY; // sk_sandbox_ ou sk_live_
const FEDAPAY_BASE_URL = process.env.FEDAPAY_ENV === 'live'
  ? 'https://api.fedapay.com/v1'
  : 'https://sandbox-api.fedapay.com/v1';

const SUPABASE_URL = 'https://sviymzflfhyvqlyxkabq.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

// Plan VIP disponib — chak plan gen pri USD (an cents) ak dire (jou)
// NB: HTG kalkile ak menm rat orijinal la (usd_cents * 150)
const VIP_PLANS = {
  week:    { usd: 500,   days: 7,   label: '1 Semaine' },
  month:   { usd: 2000,  days: 30,  label: '1 Mois' },
  quarter: { usd: 4000,  days: 90,  label: '3 Mois' },
  year:    { usd: 20000, days: 365, label: '1 An' }
};

// FedaPay sandbox sipòte sèlman XOF — HTG/USD disponib nan live mode sèlman
const IS_LIVE = process.env.FEDAPAY_ENV === 'live';

// =====================================================
// Rate limiting — max N demand pou chak IP nan yon fenèt tan
// =====================================================
const RATE_LIMIT_MAX = 3;            // max demand
const RATE_LIMIT_WINDOW_MIN = 10;    // pou chak 10 minit

function getClientIp(req) {
  const xfwd = req.headers['x-forwarded-for'];
  if (xfwd) return xfwd.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

async function checkRateLimit(bucketKey) {
  if (!SUPABASE_SERVICE_KEY) return { allowed: true }; // fail-open si pa konfigire

  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MIN * 60 * 1000).toISOString();

  try {
    // 1. Konte demand resan pou bucket sa a
    const countRes = await fetch(
      `${SUPABASE_URL}/rest/v1/rate_limits?bucket_key=eq.${encodeURIComponent(bucketKey)}&created_at=gte.${windowStart}&select=id`,
      {
        headers: {
          'apikey': SUPABASE_SERVICE_KEY,
          'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
          'Prefer': 'count=exact'
        }
      }
    );

    const rows = await countRes.json();
    const count = Array.isArray(rows) ? rows.length : 0;

    if (count >= RATE_LIMIT_MAX) {
      return { allowed: false };
    }

    // 2. Anrejistre demand sa a
    await fetch(`${SUPABASE_URL}/rest/v1/rate_limits`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_SERVICE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ bucket_key: bucketKey })
    });

    return { allowed: true };
  } catch (e) {
    console.error('[RateLimit] Error:', e);
    return { allowed: true }; // fail-open pou pa bloke peman si Supabase gen pwoblèm
  }
}

export default async function handler(req, res) {
  // CORS headers
  const origin = req.headers.origin || '';
  const allowedOrigins = ['https://doberto-flix.com', 'https://doberto-flix.vercel.app'];
  if (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!FEDAPAY_SECRET_KEY) {
    return res.status(500).json({ error: 'Clé FedaPay non configurée sur le serveur' });
  }

  // ---- Rate limit (pa IP) ----
  const clientIp = getClientIp(req);
  const { allowed } = await checkRateLimit(`create-payment:${clientIp}`);
  if (!allowed) {
    return res.status(429).json({
      error: 'Twòp demand. Tanpri tann kèk minit anvan w eseye ankò.'
    });
  }

  // Parse body
  let body;
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (e) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  const { email, name, currency = 'USD', plan = 'month' } = body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Email invalide' });
  }

  const planDef = VIP_PLANS[plan] || VIP_PLANS.month;

  // FedaPay sandbox sèlman aksepte XOF — USD/HTG disponib nan live mode
  // Kont FedaPay live sa a sèlman konfigire pou HTG (pa gen modèl USD) —
  // "Modèle V1::Currency non trouvé" te parèt lè n te eseye voye USD.
  const selectedCurrency = IS_LIVE ? 'HTG' : 'XOF';
  const amount = IS_LIVE ? planDef.usd * 150 : planDef.usd;

  try {
    // Kreye tranzaksyon dirèkteman ak customer inline
    const txRes = await fetch(`${FEDAPAY_BASE_URL}/transactions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${FEDAPAY_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        description: 'Abonnement VIP DOBERTO-FLIX — ' + planDef.label,
        amount,
        currency: { iso: selectedCurrency },
        callback_url: 'https://doberto-flix.com/?vip_success=1',
        customer: {
          email,
          firstname: name ? name.split(' ')[0] : 'Client',
          lastname: name ? (name.split(' ').slice(1).join(' ') || 'DOBERTO-FLIX') : 'DOBERTO-FLIX'
        }
      })
    });

    const txData = await txRes.json();
    const tx = txData.v1?.transaction || txData.transaction;

    if (!tx || !tx.id) {
      console.error('[FedaPay] Transaction creation failed:', txData);
      return res.status(500).json({ error: 'Échec création transaction', details: txData });
    }

    // 3. Jwenn URL peman
    const tokenRes = await fetch(`${FEDAPAY_BASE_URL}/transactions/${tx.id}/token`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${FEDAPAY_SECRET_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const tokenData = await tokenRes.json();
    const paymentUrl = tokenData.url ||
      tokenData.v1?.token?.url ||
      `https://checkout.fedapay.com/${tokenData.v1?.token?.token || tokenData.token}`;

    return res.status(200).json({
      success: true,
      transaction_id: tx.id,
      payment_url: paymentUrl,
      amount,
      currency: selectedCurrency
    });

  } catch (e) {
    console.error('[FedaPay] Error:', e);
    return res.status(500).json({ error: 'Erreur serveur FedaPay' });
  }
}
