// ═══════════════════════════════════════════════════
//  DOBERTO-FLIX — Sports API Proxy (Vercel Serverless)
//  Clé API stockée dans Vercel Environment Variables
//  Jamais exposée côté client
// ═══════════════════════════════════════════════════

export default async function handler(req, res) {
  // CORS — autoriser seulement ton domaine
  res.setHeader('Access-Control-Allow-Origin', 'https://doberto-flix.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Récupérer endpoint + params depuis la requête
  const { endpoint, ...params } = req.query;

  if (!endpoint) {
    return res.status(400).json({ error: 'Missing endpoint parameter' });
  }

  // Construire l'URL API-Sports
  const qs = Object.entries(params)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');

  const apiUrl = `https://v3.football.api-sports.io/${endpoint}${qs ? '?' + qs : ''}`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        'x-apisports-key': process.env.API_SPORTS_KEY  // ← clé cachée ici
      }
    });

    const data = await response.json();

    // Cache 45 secondes pour économiser les requêtes
    res.setHeader('Cache-Control', 's-maxage=45, stale-while-revalidate');
    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({ error: 'API fetch failed', details: err.message });
  }
}
