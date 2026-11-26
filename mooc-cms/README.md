# mooc-cms — Strapi 5 backend for moocads.com

Serves `../mooc-web`: Projects (case studies), Blog Articles, Job Postings, Inquiries, and Momo data
(Momo Conversations, Momo Leads, Momo Insights). Locales: `en` (default) and `zh` (added on first boot).

## Local

```bash
npm install
npm run develop        # http://localhost:1337/admin — create the first admin user
```

`.env` (not committed) uses SQLite and local uploads by default. See `.env.example` for every variable.

## Heroku

- Add Heroku Postgres. Set `DATABASE_CLIENT=postgres`, `DATABASE_SSL=true`, `DATABASE_SSL_REJECT_UNAUTHORIZED=false`.
- Set fresh secrets (`APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY`).
- S3: same bucket as the old moocads.com backend. Set `AWS_*`; files go under `AWS_ROOT_PATH` (default `mooc-cms/`).
  Leave `AWS_ACL` empty if the bucket has ACLs disabled.
- `Procfile` runs `npm run start`; Heroku runs `npm run build` on deploy.

## mooc-web access

No public permissions. In Settings → API Tokens create a custom token for mooc-web
(read: project, article, job; create: inquiry, momo-conversation, momo-lead, momo-insight; update: momo-conversation)
and put it in mooc-web's `STRAPI_API_TOKEN`.

## Data rules

- Momo Conversations are deleted after 12 months (daily cron in `config/cron-tasks.ts`); Momo Leads are kept.
- Momo Insights start as `draft`; Momo only reads `approved` rows.
