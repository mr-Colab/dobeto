# DOBERTO-FLIX

DOBERTO-FLIX is a streaming-style web app with movies, series, Live TV, sports widgets, PWA support, SEO routes, and Vercel serverless API routes.

## Production Setup

1. Deploy the project to Vercel.
2. Add `API_SPORTS_KEY` in Vercel Environment Variables.
3. Redeploy after adding environment variables.
4. Confirm these URLs work:
   - `/api/sports?endpoint=fixtures&live=all`
   - `/sitemap.xml`
   - `/robots.txt`

## Important Security Notes

- Keep secret API keys on the server only.
- Supabase anon keys are public by design, but database Row Level Security must be enabled.
- Never expose Supabase service-role keys in `index.html`.

## Files To Review Before Publishing

- `index.html`
- `api/sports.js`
- `vercel.json`
- `DEPLOYMENT_CHECKLIST.md`
