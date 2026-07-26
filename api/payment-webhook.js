// api/payment-webhook.js — FedaPay Webhook Handler
// Vercel Serverless Function
// Webhook URL: https://doberto-flix.com/api/payment-webhook

const SUPABASE_URL = 'https://sviymzflfhyvqlyxkabq.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY; // metye nan Vercel env vars
const FEDAPAY_SECRET_KEY = process.env.FEDAPAY_SECRET_KEY;     // sk_sandbox_... ou sk_live_...

// Menm tab plan ak api/create-payment.js — sèvi pou detèmine konbyen jou
// bay lè yon peman rive, apati montan an (paske FedaPay pa toujou ban nou
// tounen metadata plan nan lè evènman webhook la rive).
const VIP_PLANS = {
  week:    { usd: 500,   htg: 75000,   days: 7 },
  month:   { usd: 2000,  htg: 300000,  days: 30 },
  quarter: { usd: 4000,  htg: 600000,  days: 90 },
  year:    { usd: 20000, htg: 3000000, days: 365 }
};

function resolveVipDays(amountCents) {
  for (const key in VIP_PLANS) {
    const p = VIP_PLANS[key];
    // amountCents ka matche swa valè USD la, swa valè HTG la, swa (nan sandbox)
    // menm chif la voye kòm XOF pou tès.
    if (amountCents === p.usd || amountCents === p.htg) return p.days;
  }
  return 30; // fallback — pa ta dwe rive si montan an soti nan VIP_PLANS
}

// =====================================================
// Verifikasyon siganati FedaPay (HMAC-SHA256)
// =====================================================
async function verifyFedaPaySignature(body, signature) {
  if (!FEDAPAY_SECRET_KEY || !signature) return false;
  try {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(FEDAPAY_SECRET_KEY);
    const cryptoKey = await crypto.subtle.importKey(
      'raw', keyData, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
    );
    const bodyData = encoder.encode(body);
    const sigBuffer = await crypto.subtle.sign('HMAC', cryptoKey, bodyData);
    const sigHex = Array.from(new Uint8Array(sigBuffer))
      .map(b => b.toString(16).padStart(2, '0')).join('');
    return sigHex === signature;
  } catch (e) {
    console.error('[Webhook] Signature error:', e);
    return false;
  }
}

// =====================================================
// Mete VIP nan Supabase apre peman reyisi
// =====================================================
async function setUserVIP(email, transactionId, amountCents, currency) {
  // Idempotence — si tranzaksyon sa a deja trete, pa fè l ankò
  const existingRes = await fetch(
    `${SUPABASE_URL}/rest/v1/payments?transaction_id=eq.${encodeURIComponent(String(transactionId))}&select=id`,
    {
      headers: {
        'apikey': SUPABASE_SERVICE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`
      }
    }
  );
  const existing = await existingRes.json();
  if (Array.isArray(existing) && existing.length > 0) {
    console.log(`[Webhook] Transaction ${transactionId} already processed — skipping`);
    return null;
  }

  const now = new Date();
  const expiresAt = new Date(now);
  expiresAt.setDate(expiresAt.getDate() + resolveVipDays(amountCents));

  // 1. Chèche user pa email
  const searchRes = await fetch(
    `${SUPABASE_URL}/rest/v1/profiles?email=eq.${encodeURIComponent(email)}&select=id`,
    {
      headers: {
        'apikey': SUPABASE_SERVICE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`
      }
    }
  );
  const users = await searchRes.json();

  if (!users || users.length === 0) {
    console.warn('[Webhook] User not found:', email);
    // Kree yon enregistrement pou li menm jan an
  } else {
    const userId = users[0].id;

    // 2. Mete à jour statut VIP
    await fetch(
      `${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}`,
      {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_SERVICE_KEY,
          'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          is_vip: true,
          vip_expires_at: expiresAt.toISOString(),
          vip_activated_at: now.toISOString()
        })
      }
    );
  }

  // 3. Anrejistre peman nan tablo payments
  await fetch(
    `${SUPABASE_URL}/rest/v1/payments`,
    {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_SERVICE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        email,
        transaction_id: String(transactionId),
        amount: amountCents,
        currency,
        status: 'approved',
        vip_expires_at: expiresAt.toISOString(),
        created_at: now.toISOString()
      })
    }
  );

  console.log(`[Webhook] VIP aktivé pou ${email} — ekspire ${expiresAt.toISOString()}`);
  return expiresAt.toISOString();
}

// =====================================================
// Handler prensipal
// =====================================================
export default async function handler(req, res) {
  // Sèlman POST ki aksepte
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Li raw body
  let rawBody = '';
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    rawBody = Buffer.concat(chunks).toString('utf8');
  } catch (e) {
    return res.status(400).json({ error: 'Cannot read body' });
  }

  // Verifye siganati — OBLIGATWA (pa opsyonèl)
  const signature = req.headers['x-fedapay-signature'] || '';
  if (!signature) {
    console.warn('[Webhook] Missing signature — rejected');
    return res.status(401).json({ error: 'Missing signature' });
  }
  const valid = await verifyFedaPaySignature(rawBody, signature);
  if (!valid) {
    console.warn('[Webhook] Invalid signature');
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // Parse JSON
  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch (e) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  console.log('[Webhook] Event received:', payload.name || payload.event);

  // ===== Jere evènman FedaPay =====
  const eventName = payload.name || payload.event || '';
  const transaction = payload.data || payload.transaction || {};

  // Sèlman peman reyisi
  if (
    eventName === 'transaction.approved' ||
    eventName === 'transaction.succeeded' ||
    (transaction.status && transaction.status === 'approved')
  ) {
    // Jwenn email kliyan
    const customer = transaction.customer || {};
    const email = customer.email || transaction.email || '';
    const transactionId = transaction.id || transaction.reference || 'unknown';
    const amountCents = transaction.amount || 0;
    const currency = transaction.currency?.iso || transaction.currency || 'USD';

    if (!email) {
      console.warn('[Webhook] No email in transaction');
      return res.status(200).json({ received: true, warning: 'No email found' });
    }

    try {
      const expiresAt = await setUserVIP(email, transactionId, amountCents, currency);
      if (expiresAt === null) {
        return res.status(200).json({ received: true, status: 'already_processed', email });
      }
      return res.status(200).json({
        received: true,
        status: 'vip_activated',
        email,
        vip_expires_at: expiresAt
      });
    } catch (e) {
      console.error('[Webhook] Error activating VIP:', e);
      return res.status(500).json({ error: 'Failed to activate VIP' });
    }
  }

  // Lòt evènman — jis aksepte
  return res.status(200).json({ received: true, event: eventName, ignored: true });
}
