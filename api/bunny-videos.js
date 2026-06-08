// api/bunny-videos.js
// Vercel Serverless Function — API key Bunny pa janm ale nan browser

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const LIBRARY_ID = process.env.BUNNY_LIBRARY_ID;
  const API_KEY    = process.env.BUNNY_API_KEY;

  if (!LIBRARY_ID || !API_KEY) {
    return res.status(500).json({ error: 'Bunny config manke nan Vercel env vars' });
  }

  try {
    const response = await fetch(
      `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos?page=1&itemsPerPage=100&orderBy=date`,
      {
        headers: {
          'AccessKey': API_KEY,
          'accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Bunny API error: ${response.status}`);
    }

    const data = await response.json();

    // Retounen sèlman sa frontend bezwen — pa API key, pa sekrè
    const videos = (data.items || []).map(v => ({
      id:          v.guid,
      title:       v.title,
      duration:    v.length,
      thumbnail:   v.thumbnailFileName
        ? `https://${process.env.BUNNY_CDN_HOSTNAME || 'vz-c12c4c81-550.b-cdn.net'}/${v.guid}/${v.thumbnailFileName}`
        : null,
      embedUrl:    `https://iframe.mediadelivery.net/embed/${LIBRARY_ID}/${v.guid}?autoplay=true&preload=true`,
      status:      v.status, // 4 = ready
      dateUploaded: v.dateUploaded,
    }));

    return res.status(200).json({ videos });

  } catch (err) {
    console.error('Bunny fetch error:', err);
    return res.status(500).json({ error: err.message });
  }
}
