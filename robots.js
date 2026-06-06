/**
 * /api/robots.js — robots.txt dinamik
 * Accès: https://doberto-flix.vercel.app/robots.txt (via rewrite)
 */
const SITE_URL = 'https://doberto-flix.com';

export default function handler(req, res) {
  const content = `User-agent: *
Allow: /

# Bloke API routes
Disallow: /api/

# Sitemap
Sitemap: ${SITE_URL}/sitemap.xml
`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400');
  res.status(200).send(content);
}
