/**
 * /api/sitemap.js — Sitemap XML dinamik pou DOBERTO-FLIX
 * Vercel Serverless Function
 * Deplwaye sou: https://doberto-flix.vercel.app/api/sitemap
 *
 * Fè REDIRECT nan vercel.json:
 *   { "source": "/sitemap.xml", "destination": "/api/sitemap" }
 */

const SITE_URL   = 'https://doberto-flix.com';
const TMDB_PROXY = process.env.TMDB_PROXY_URL || 'https://sviymzflfhyvqlyxkabq.supabase.co/functions/v1/tmdb-proxy';

// Estatik paj yo — toujou nan sitemap
const STATIC_PAGES = [
  { url: '/',              changefreq: 'daily',   priority: '1.0' },
  { url: '/?page=movies',  changefreq: 'daily',   priority: '0.9' },
  { url: '/?page=series',  changefreq: 'daily',   priority: '0.9' },
  { url: '/?page=drama',   changefreq: 'weekly',  priority: '0.7' },
];

/**
 * Chèche top 100 films + 100 seri nan TMDB via proxy
 */
async function fetchTopTitles() {
  const endpoints = [
    '/movie/popular?language=fr-FR&page=1',
    '/movie/popular?language=fr-FR&page=2',
    '/movie/popular?language=fr-FR&page=3',
    '/movie/popular?language=fr-FR&page=4',
    '/movie/popular?language=fr-FR&page=5',
    '/tv/popular?language=fr-FR&page=1',
    '/tv/popular?language=fr-FR&page=2',
    '/tv/popular?language=fr-FR&page=3',
    '/tv/popular?language=fr-FR&page=4',
    '/tv/popular?language=fr-FR&page=5',
  ];

  const titles = [];

  await Promise.allSettled(
    endpoints.map(async (ep) => {
      const type = ep.startsWith('/tv') ? 'tv' : 'movie';
      try {
        const url = `${TMDB_PROXY}?endpoint=${encodeURIComponent(ep.split('?')[0])}&language=fr-FR`;
        const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
        if (!res.ok) return;
        const data = await res.json();
        (data.results || []).forEach((m) => {
          const title = m.title || m.name || '';
          const date  = m.release_date || m.first_air_date || '';
          if (m.id && title) {
            titles.push({ id: m.id, type, title, date, poster: m.poster_path || '' });
          }
        });
      } catch (_) {}
    })
  );

  // Dedouble pa ID
  const seen = new Set();
  return titles.filter((t) => {
    if (seen.has(`${t.type}-${t.id}`)) return false;
    seen.add(`${t.type}-${t.id}`);
    return true;
  });
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemap(titles) {
  const today = new Date().toISOString().slice(0, 10);

  const staticEntries = STATIC_PAGES.map(
    (p) => `
  <url>
    <loc>${SITE_URL}${escapeXml(p.url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  ).join('');

  const dynamicEntries = titles.map((t) => {
    const slug  = encodeURIComponent(t.id);
    const loc   = `${SITE_URL}/?movie=${slug}&type=${encodeURIComponent(t.type)}`;
    const image = t.poster
      ? `https://image.tmdb.org/t/p/w500${t.poster}`
      : '';
    const lastmod = t.date ? t.date.slice(0, 10) : today;

    return `
  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${t.type === 'movie' ? '0.8' : '0.75'}</priority>${image ? `
    <image:image>
      <image:loc>${escapeXml(image)}</image:loc>
      <image:title>${escapeXml(t.title)}</image:title>
    </image:image>` : ''}
  </url>`;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticEntries}
${dynamicEntries}
</urlset>`;
}

export default async function handler(req, res) {
  try {
    const titles  = await fetchTopTitles();
    const sitemap = buildSitemap(titles);

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    // Cache 12 è côté CDN Vercel, revalide en fond chak 12è
    res.setHeader('Cache-Control', 'public, s-maxage=43200, stale-while-revalidate=86400');
    res.status(200).send(sitemap);
  } catch (err) {
    console.error('Sitemap error:', err);
    // Fallback: sitemap minimalis
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><priority>1.0</priority></url>
</urlset>`);
  }
}
