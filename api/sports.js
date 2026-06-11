// DOBERTO-FLIX - Sports API Proxy (Vercel Serverless)
// API key is stored in Vercel Environment Variables and never exposed client-side.

export default async function handler(req, res) {
  const allowedOrigins = new Set([
    'https://doberto-flix.vercel.app',
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173'
  ]);
  const origin = req.headers.origin;

  res.setHeader('Access-Control-Allow-Origin', allowedOrigins.has(origin) ? origin : 'https://doberto-flix.vercel.app');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { endpoint, ...params } = req.query;

  if (!endpoint) {
    return res.status(400).json({ error: 'Missing endpoint parameter' });
  }

  if (!process.env.API_SPORTS_KEY) {
    return res.status(500).json({
      error: 'Missing API_SPORTS_KEY',
      message: 'Add API_SPORTS_KEY in Vercel Environment Variables.'
    });
  }

  const qs = Object.entries(params)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');

  const apiUrl = `https://v3.football.api-sports.io/${endpoint}${qs ? '?' + qs : ''}`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        'x-apisports-key': process.env.API_SPORTS_KEY
      }
    });

    const data = await response.json();

    res.setHeader('Cache-Control', 's-maxage=45, stale-while-revalidate');
    return res.status(response.ok ? 200 : response.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: 'API fetch failed', details: err.message });
  }
}
