// api/sitemap.js — Jenere sitemap.xml dinamik pou DOBERTO-FLIX
// Vercel Serverless Function
// GET /api/sitemap.xml

const SITE_URL = 'https://dobertoflix.com';
const TMDB_TOKEN = process.env.TMDB_BEARER_TOKEN; // Ajoute nan Vercel env vars
const TMDB_BASE  = 'https://api.themoviedb.org/3';

// Kontni lokal Ayiti (senkronize ak HAITI_VIDEOS nan index.html)
const LOCAL_CONTENT = [
  { id: 'ht_001', title: 'Ranmase',           type: 'movie', year: '2022' },
  { id: 'ht_002', title: 'Ti Kay La',          type: 'tv',    year: '2023' },
  { id: 'ht_003', title: 'Ayiti Debou',        type: 'doc',   year: '2021' },
  { id: 'ht_004', title: 'Konpa Dirèk Best Of',type: 'music', year: '2024' },
];

// Paj estatik prensipal
const STATIC_PAGES = [
  { url: '/',           priority: '1.0', changefreq: 'daily'   },
  { url: '/?page=haiti',priority: '0.9', changefreq: 'weekly'  },
  { url: '/about.html', priority: '0.5', changefreq: 'monthly' },
  { url: '/cgu.html',   priority: '0.4', changefreq: 'monthly' },
  { url: '/privacy.html',priority: '0.4',changefreq: 'monthly' },
];

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry({ loc, lastmod, changefreq, priority }) {
  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod || new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${changefreq || 'weekly'}</changefreq>
    <priority>${priority || '0.7'}</priority>
  </url>`;
}

async function fetchTmdbPopular(endpoint, type, pages = 2) {
  if (!TMDB_TOKEN) return [];
  const results = [];
  for (let page = 1; page <= pages; page++) {
    try {
      const res = await fetch(`${TMDB_BASE}${endpoint}?page=${page}&language=fr-FR`, {
        headers: { Authorization: `Bearer ${TMDB_TOKEN}` }
      });
      const data = await res.json();
      if (data.results) {
        data.results.forEach(item => {
          results.push({ id: item.id, title: item.title || item.name, type });
        });
      }
    } catch (e) {
      console.error(`[Sitemap] TMDB fetch error (${endpoint}):`, e.message);
    }
  }
  return results;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).end();
  }

  // Cache 6 èdtan sou Vercel Edge
  res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=3600');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');

  const today = new Date().toISOString().split('T')[0];
  const entries = [];

  // 1. Paj estatik
  STATIC_PAGES.forEach(p => {
    entries.push(urlEntry({
      loc: `${SITE_URL}${p.url}`,
      lastmod: today,
      changefreq: p.changefreq,
      priority: p.priority
    }));
  });

  // 2. Kontni lokal Ayiti
  LOCAL_CONTENT.forEach(item => {
    entries.push(urlEntry({
      loc: `${SITE_URL}/?movie=${encodeURIComponent(item.id)}&type=${encodeURIComponent(item.type)}`,
      lastmod: `${item.year}-01-01`,
      changefreq: 'monthly',
      priority: '0.8'
    }));
  });

  // 3. Fim TMDB popilè (si TMDB_BEARER_TOKEN konfigire)
  if (TMDB_TOKEN) {
    const [movies, tvShows, trending] = await Promise.all([
      fetchTmdbPopular('/movie/popular', 'movie', 3),
      fetchTmdbPopular('/tv/popular',    'tv',    2),
      fetchTmdbPopular('/trending/all/week', 'movie', 1),
    ]);

    const seen = new Set();
    [...trending, ...movies, ...tvShows].forEach(item => {
      const key = `${item.type}-${item.id}`;
      if (seen.has(key)) return;
      seen.add(key);
      entries.push(urlEntry({
        loc: `${SITE_URL}/?movie=${encodeURIComponent(item.id)}&type=${encodeURIComponent(item.type)}`,
        lastmod: today,
        changefreq: 'weekly',
        priority: '0.7'
      }));
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${entries.join('\n')}
</urlset>`;

  return res.status(200).send(xml);
}
