// api/create-payment.js — Kreye yon tranzaksyon FedaPay
// Vercel Serverless Function
// POST /api/create-payment  { email, name, currency }

const FEDAPAY_SECRET_KEY = process.env.FEDAPAY_SECRET_KEY; // sk_sandbox_ ou sk_live_
const FEDAPAY_BASE_URL = process.env.FEDAPAY_ENV === 'live'
  ? 'https://api.fedapay.com/v1'
  : 'https://sandbox-api.fedapay.com/v1';

// Prix abonnman VIP — $5 USD = 500 cents, 750 HTG
// NB: FedaPay sandbox sipòte sèlman XOF — HTG disponib nan live mode sèlman
const IS_LIVE = process.env.FEDAPAY_ENV === 'live';
const PRICES = {
  USD: 500,   // en cents
  HTG: 75000  // en centimes (750 HTG * 100) — live mode sèlman
};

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

  // Parse body
  let body;
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (e) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  const { email, name, currency = 'USD' } = body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Email invalide' });
  }

  const validCurrencies = ['USD', 'HTG'];
  let selectedCurrency = validCurrencies.includes(currency.toUpperCase())
    ? currency.toUpperCase()
    : 'USD';

  // FedaPay sandbox pa sipòte HTG — fòse USD si pa nan live mode
  if (selectedCurrency === 'HTG' && !IS_LIVE) {
    selectedCurrency = 'USD';
  }

  const amount = PRICES[selectedCurrency]; // en centimes

  try {
    // 1. Kreye kliyan FedaPay
    const customerRes = await fetch(`${FEDAPAY_BASE_URL}/customers`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${FEDAPAY_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        firstname: name ? name.split(' ')[0] : 'Client',
        lastname:  name ? (name.split(' ').slice(1).join(' ') || 'DOBERTO-FLIX') : 'DOBERTO-FLIX'
      })
    });

    const customerData = await customerRes.json();
    const customerId = customerData.v1?.customer?.id || customerData.customer?.id;

    // 2. Kreye tranzaksyon
    const txRes = await fetch(`${FEDAPAY_BASE_URL}/transactions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${FEDAPAY_SECRET_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        description: 'Abonnement VIP DOBERTO-FLIX — 1 mois',
        amount,
        currency: { iso: selectedCurrency },
        callback_url: 'https://doberto-flix.com/?vip_success=1',
        customer: customerId ? { id: customerId } : { email }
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
