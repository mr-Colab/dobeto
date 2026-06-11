# DOBERTO-FLIX Deployment Checklist

## Required before production

- Add `API_SPORTS_KEY` in Vercel Environment Variables.
- Confirm Supabase Row Level Security is enabled for public tables.
- Do not expose Supabase service-role keys in client-side files.
- Test `/api/sports?endpoint=fixtures&live=all` after deploy.
- Test `/api/health` after deploy and confirm `sportsApiConfigured` is `true`.
- Test `/sitemap.xml` and `/robots.txt` after deploy.
- Visit a fake page like `/page-that-does-not-exist` and confirm the branded 404 page appears.

## Professional polish

- Use a custom domain.
- Keep `og-image.jpg`, `icon-192.png`, `icon-512.png`, and `manifest.json` updated with the same brand identity.
- Review Terms, Privacy, Cookies, and DMCA text before publishing.
- Keep admin tools protected outside the public user flow.
- Keep `SECURITY.md` and `.well-known/security.txt` in sync.

## Sports API behavior

- If live football is empty, the UI should show an empty state instead of looking broken.
- If Vercel returns `Missing API_SPORTS_KEY`, add or fix the env var and redeploy.
- Basketball should not be advertised as live until a real basketball API is connected.
