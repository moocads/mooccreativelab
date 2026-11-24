# Deploying moocads.com (Payload + Cloudflare)

One-time setup, run on your Mac in this folder. Needs Node 22.23.4+ or 24.22.1+.

```bash
npm install
npx wrangler login

# 1. Create the database and media bucket
npx wrangler d1 create mooccreativelab          # copy the printed database_id into wrangler.jsonc
npx wrangler r2 bucket create mooccreativelab-media

# 2. Set the Payload secret on the Worker (and locally)
openssl rand -hex 32                             # copy the value
npx wrangler secret put PAYLOAD_SECRET           # paste it
cp .env.example .env && cp .dev.vars.example .dev.vars   # paste the same value into both

# 3. First deploy (runs migrations on D1, then builds and uploads the Worker)
npm run deploy

# 4. Import the four existing case studies into the live CMS
NODE_ENV=production npm run seed
```

Then open `https://mooccreativelab.<your-subdomain>.workers.dev/admin`, create the first admin user, and check `/works`.
Attach the real domain in Cloudflare: Workers & Pages → mooccreativelab → Settings → Domains & Routes.

## Local development

```bash
npm run payload -- migrate   # create local tables (.wrangler/state, never production)
npm run seed                 # load the case studies locally
npm run dev                  # http://localhost:3000 and /admin
```

## Automatic deploys (GitHub Actions)

`.github/workflows/deploy.yml` type-checks every pull request and deploys every push to `main`.
Add these repository secrets: `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers" plus D1 edit), `CLOUDFLARE_ACCOUNT_ID`, `PAYLOAD_SECRET`.
Protect `main` so AI agents can only open pull requests.

## Changing content models

1. Edit a file in `src/collections`.
2. `npm run generate:types && npm run generate:importmap`
3. `npm run migrate:create -- describe-the-change`
4. Commit everything, including the new file in `src/migrations`. The deploy applies it.

## Not done yet

- Email notification for new inquiries (choose SendGrid or Cloudflare Email Sending, then add an email adapter and an `afterChange` hook on `inquiries`).
- Spam protection on `/api/inquiries` (Cloudflare Turnstile).
- Services pages still read from `src/data/services.ts`.
