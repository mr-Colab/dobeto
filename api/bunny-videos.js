// api/bunny-videos.js
// Vercel Serverless Function — API key Bunny + TMDB pa janm ale nan browser

const TMDB_BASE    = 'https://api.themoviedb.org/3';
const TMDB_IMG     = 'https://image.tmdb.org/t/p/w500';
const TMDB_KEY     = process.env.TMDB_API_KEY || 'c3024ee894df8464463523b1d835c9a4';

// ── Detekte si se seri (S01E01, Season, etc.) ──
function detectType(title) {
  return /s\d{1,2}e\d{1,2}|season|saison|ep\.?\s*\d|épisode/i.test(title) ? 'tv' : 'movie';
}

// ── Netwaye titre pou TMDB search (retire S01E01, ane, etc.) ──
function cleanTitle(title) {
  return title
    .replace(/\.[^.]+$/, '')           // retire extension (.mp4)
    .replace(/s\d{1,2}e\d{1,2}.*/i, '') // retire S01E01 ak sa ki swiv
    .replace(/season\s*\d+.*/i, '')
    .replace(/saison\s*\d+.*/i, '')
    .replace(/\(\d{4}\)/, '')          // retire (2024)
    .replace(/\[\d{4}\]/, '')
    .replace(/[_.]/g, ' ')             // remplace pwen/underscore pa espas (pa tiret)
    .trim();
}

// ── Chèche TMDB pou yon fim oswa seri ──
async function fetchTMDB(title, type) {
  const clean    = cleanTitle(title);
  const endpoint = type === 'tv' ? 'search/tv' : 'search/movie';
  const nameKey  = type === 'tv' ? 'name' : 'title';

  const url = `${TMDB_BASE}/${endpoint}?api_key=${TMDB_KEY}&query=${encodeURIComponent(clean)}&language=fr-FR`;

  try {
    const r    = await fetch(url);
    const data = await r.json();
    const hit  = data.results?.[0];
    if (!hit) return null;

    return {
      tmdbId:      hit.id,
      title:       hit[nameKey] || clean,
      poster:      hit.poster_path   ? `${TMDB_IMG}${hit.poster_path}`   : null,
      backdrop:    hit.backdrop_path ? `${TMDB_IMG}${hit.backdrop_path}` : null,
      description: hit.overview      || '',
      rating:      hit.vote_average  ? hit.vote_average.toFixed(1) : '7.0',
      year:        (hit.release_date || hit.first_air_date || '2024').slice(0, 4),
      genre:       'Films',
    };
  } catch {
    return null;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const LIBRARY_ID  = process.env.BUNNY_LIBRARY_ID;
  const API_KEY     = process.env.BUNNY_API_KEY;
  const CDN_HOST    = process.env.BUNNY_CDN_HOSTNAME || 'vz-c12c4c81-550.b-cdn.net';

  if (!LIBRARY_ID || !API_KEY) {
    return res.status(500).json({ error: 'Bunny config manke nan Vercel env vars' });
  }

  try {
    // ── 1. Chaje tout videyo Bunny ──
    const bunnyRes = await fetch(
      `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos?page=1&itemsPerPage=100&orderBy=date`,
      { headers: { 'AccessKey': API_KEY, 'accept': 'application/json' } }
    );
    if (!bunnyRes.ok) { const t = await bunnyRes.text().catch(()=>""); throw new Error(`Bunny ${bunnyRes.status}: ${t.slice(0,120)}`); }
    const bunnyData = await bunnyRes.json();

    const readyVideos = (bunnyData.items || []).filter(v => v.status === 4);

    // ── 2. Pou chak videyo, chèche TMDB an paralèl ──
    const videos = await Promise.all(readyVideos.map(async (v) => {
      const type   = detectType(v.title);
      const tmdb   = await fetchTMDB(v.title, type);

      return {
        id:           'bunny_' + v.guid,
        bunnyId:      v.guid,
        title:        tmdb?.title        || cleanTitle(v.title),
        type:         type,
        genre:        tmdb?.genre        || 'Films',
        year:         tmdb?.year         || new Date(v.dateUploaded).getFullYear().toString(),
        poster:       tmdb?.poster       || (v.thumbnailFileName ? `https://${CDN_HOST}/${v.guid}/${v.thumbnailFileName}` : ''),
        backdrop:     tmdb?.backdrop     || '',
        description:  tmdb?.description  || '',
        rating:       tmdb?.rating       || '7.0',
        tmdbId:       tmdb?.tmdbId       || null,
        embedUrl:     `https://iframe.mediadelivery.net/embed/${LIBRARY_ID}/${v.guid}?autoplay=true&preload=true`,
        duration:     v.length,
        dateUploaded: v.dateUploaded,
      };
    }));

    return res.status(200).json({ videos });

  } catch (err) {
    console.error('Bunny/TMDB fetch error:', err);
    return res.status(500).json({ error: err.message, videos: [] });
  }
}
