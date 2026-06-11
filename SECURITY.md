# Security Policy

## Reporting a Vulnerability

If you find a security issue, please report it privately by email:

`dobertoflix@gmail.com`

Please include:

- A clear description of the issue.
- Steps to reproduce it.
- The affected URL or file.
- Any screenshots or logs that help explain the problem.

## Secrets

- Do not commit `.env` files.
- Keep `API_SPORTS_KEY` in Vercel Environment Variables only.
- Never expose Supabase service-role keys in client-side files.

## Supported Deployment

The production deployment target is Vercel.
