# mooc-web — local dev and deploy

Needs Node 22 and npm.

```bash
npm install
cp .env.example .env.local   # fill STRAPI_URL / STRAPI_API_TOKEN once mooc-cms is running
npm run dev                  # http://localhost:3000 (English) and http://localhost:3000/zh (Chinese)
```

Checks:

```bash
npm run typecheck && npm run lint && npm run build
```

Deploy: Mike imports this repository into Vercel himself (root directory `.`) and sets the same env vars there.
Do not touch the production moocads.com until the new site is approved for launch.
