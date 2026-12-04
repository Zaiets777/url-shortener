# Issue #30 — Deployment verification checklist

- [ ] PR merged into `main`; Render service deploys that commit with root `backend`.
- [ ] `DATABASE_URL` points to correct Neon production database; database tables and migrations are present.
- [ ] Render environment values set: `NODE_ENV=production`, `FRONTEND_URL=https://url-shortener-zaiets.vercel.app`, `COOKIE_SAME_SITE=none`, `SHORT_URL_ORIGIN=https://url-shortener-liei.onrender.com`, `JWT_SECRET` (private), `DATABASE_URL` (private).
- [ ] Render health and DB health return HTTP 200.
- [ ] Swagger UI `/api/docs` loads publicly; `/api/v1/openapi.json` returns a valid spec.
- [ ] Browser Network: OPTIONS /auth/login returns permitted origin and `Access-Control-Allow-Credentials: true`; POST goes to Render URL, not Vercel.
- [ ] Login response `Set-Cookie` contains `HttpOnly`, `Secure`, `SameSite=None`; session check `/api/v1/auth/me` works with `credentials: include` (subject to browser third-party cookie policies).
- [ ] `npm test` exits 0; `npm run test:coverage` exits 0 and >=70% line coverage.
- [ ] `.env` not committed, `.env.example` tracked.

Public URLs (verify before marking complete):
- Backend: https://url-shortener-liei.onrender.com
- Swagger: https://url-shortener-liei.onrender.com/api/docs
