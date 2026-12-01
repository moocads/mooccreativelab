# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/app/(frontend)` and `src/components`. Content that editors change lives in Payload CMS (`src/collections`), served from `/admin`.

## Stack and deployment

- Next.js 16 (App Router, `cacheComponents` on) + Tailwind v4 + `motion` (`motion/react`) + next-intl. npm only, Node 22. Frontend deploys to Vercel (Mike imports/pushes it himself); CMS is Strapi in `../mooc-cms` (Heroku + Postgres, S3 media).
- Follow the MOOC frontend standard (`website-projects/_skills/mooc-website/references/frontend-standard.md`). This project keeps its `src/` layout.
- i18n: `en` (default, no prefix) and `zh` (`/zh/...`). Routes live in `src/app/[locale]/`; every page calls `setRequestLocale(locale)`. Use `Link`, `usePathname`, `useRouter` from `@/i18n/navigation`, never `next/link`. UI strings go in both `src/messages/en.json` and `zh.json`; if a `"use client"` component calls `useTranslations(ns)`, add `ns` to `CLIENT_MESSAGE_NAMESPACES` in `src/app/[locale]/layout.tsx`.
- `usePathname()` / `useSearchParams()` in client components must render inside `<Suspense>` (cacheComponents).
- Never set `alternates.canonical` in a layout (children inherit it). Every page exports `generateMetadata` via `staticPageMetadata()` / `pageMetadata()` from `src/lib/seo.ts` (canonical + hreflang). Page titles/descriptions live in messages under `Meta.<page>`.
- `zh.json` only needs translated keys: missing keys fall back to English (`src/i18n/request.ts`).
- Navigation and the 7 industry slugs: `src/data/site.ts` + `src/data/services.ts`. Old prototype URLs are 301'd in `next.config.ts` (`LEGACY_REDIRECTS`); add one whenever a public URL changes.
- Prices: only from `src/lib/pricing.ts` (USD base, fixed FX, unit-tested with `npm test`); never hard-code a price in copy or components. Currency = cookie choice, else edge country header (`src/lib/currency.ts`); anything that reads it renders inside `<Suspense>`.
- Every quote CTA uses `QUOTE_HREF` from `src/data/site.ts` (the /inquiry form until Momo, the AI quote assistant, ships last).
- Case studies: `src/lib/projects.ts` (static data in `src/data/projects.ts` until Strapi is connected; keep the `Project` type as the frontend contract).
- Specs: services/pricing and sitemap live in the claude.ai project docs `moocads-services-pricing-spec.md` and `moocads-sitemap.md`.
- Done = `npm run typecheck && npm run lint && npm run build` pass.

## Layout and content rules (Nov 2026 redesign, replaces the DESIGN / AUTOMATE hero)

- Every section uses `Container` (`max-w-7xl mx-auto px-6`) via `Section` (`py-16`). No other page widths.
- Type scale: `.type-h1` / `.type-h2` / `.type-h3` / `.type-eyebrow` / `.type-lead` / `.type-body` in `globals.css`. Body copy uses `text-brand-text` (#3F495E); blue is for headings and actions. One h1 per page.
- Heroes are compact (`PageHero`): eyebrow, h1, lead, highlights, CTAs and an image slot all in the first screen. Home hero = positioning line (Nov 30 2026: EN 'We deliver the work. We build the knowledge.' / ZH '完成当下的工作，沉淀企业的知识。' — working line until the new slogan is final) + CTAs 'Book a call' (/fde#book) and 'Get a website quote' + stats on the left; on the right a looping demo (`hero-demo.tsx`): stacked site tiles, a typed client request, then an AI result panel — scenes: maintenance update, instant quote (engine prices, visitor currency), bilingual page. Keep the pause button (WCAG 2.2.2). Real screenshots go in `TILE_IMAGES` (main 480×620, back 300×340 / 320×400).
- Positioning (Nov 30 2026): MOOC = AI-native production & FDE partner. Home order: hero → `HomeEnterprise` (flagship) → `HomeServices` (websites as the entry service, "Need just a website? Start here.") → rest.
- Copy is specific and SEO-oriented (service + industry + location terms). Pages end with an FAQ (`FaqSection` also outputs FAQPage JSON-LD) and `CtaBanner`.
- Images: `MediaSlot` with the final export size (`width`/`height`) and a label. Without `src` it shows a sized placeholder; Mike supplies the images later.

## Archived: 3D ring direction (no longer used on the site; GLB files kept in public/models)

- The approved visual target is `/Users/mikema/.codex/generated_images/01a0270f-b737-7012-963b-f574a1ea847b/exec-2e8e400d-ebb5-476a-b986-9d423de803be.png` for the hero, combined with the lower-page structure from `exec-f3dbfa5c-05f0-4196-8338-6c5aacdd770b.png`.
- Use the supplied local `Unbounded-Black.ttf` and `Unbounded-Bold.ttf` files for display text. Do not substitute a similar display font.
- Use Ubuntu Sans for navigation, body copy, and controls.
- Brand colors are blue `#2A3D97`, green `#329D48`, light neutral `#DFE2EE`, body `#3F495E`, and rare red `#E52D1F`.
- The site is bilingual (English default, Chinese at /zh). CMS is Strapi (`mooc-cms`). Do not modify the existing production website until the new site is approved for launch.
- The updated hero object direction is a thick circular ring: light-gray porous concrete on top, with reflective gold starting at the bottom and climbing upward in an irregular wrapping boundary. Preserve real 3D depth, continuous 360-degree drag rotation, gentle idle rotation, touch support, and reduced-motion behavior.
- Rebuild the ring in two approval-gated stages. Stage one is shape only: a solid thick annular disc with a cut-out center, relatively flat front/back faces, visible straight sidewalls, narrow chamfers, irregular stone-like edge damage, and clear angular edges rather than a rounded torus cross-section. Do not add the final concrete or gold materials until the user approves front silhouette, hole size, thickness, and edge treatment. Stage two uses opaque rough light-gray concrete and rough cast gold, with gold wrapping upward from below.
- The approved v2 annular-disc shape is locked. For the photoreal material pass, use `public/textures/rock_39-bump.png` as non-color rock height detail and target real layered stone rather than generic concrete pores. The gold reference is a natural raw gold nugget: multi-scale craggy relief, irregular micro-facets, varied roughness and dark/bright gold variation, never polished, transparent, plastic, or uniformly smooth.
- The user-supplied `golden-ratio-hollow-disk.glb` is now the approved website replacement asset. Preserve its single opaque mesh and embedded base-color, metallic/roughness, and bump textures; do not recreate the old two-layer shader-discard material split. Keep the existing centered drag, touch, idle rotation, and reduced-motion behavior.
- For the texture-v2 pass, keep the `golden-ratio-hollow-disk.glb` geometry and proportions unchanged. Use the complete `concrete_layers_02` PBR source set for light-gray layered concrete, bake height detail into normals rather than displacing vertices, and target the supplied hoop reference's soft white studio lighting and fine irregular raw-gold wrinkles. The website asset is `public/models/golden-ratio-hollow-disk-texture-v2.glb`.
- The current website hero asset is `public/models/golden-ratio-hollow-disk-2.glb`: preserve its geometry and proportions, opaque rough `cast-indigo` material, and built-in `COLOR_0` blue-bottom gradient. Do not replace its vertex colors with the earlier concrete/gold baked textures unless the user explicitly asks to revert.
- Animate the indigo gradient continuously in the website shader without changing the GLB geometry: each 10–16 second cycle must immediately flow into the next with no dwell, while both direction and blue coverage change independently. Keep coverage between 50% and 80%. The white-to-pale-blue-to-indigo transition itself must extend across a long section of the ring rather than appearing as a narrow feathered boundary. Keep the gradient static when `prefers-reduced-motion` is active, and keep gradient motion independent from pointer and idle object rotation.

## Home "Latest works" section (Nov 2026)

- `home-work.tsx` → `work-marquee.tsx`: two full-bleed rows (upper scrolls left→right, lower right→left) with edge fades; cover image cards showing only the client name at bottom-left. Hovering a row eases it to a stop; the card fades in a solid brand-blue bottom panel (20% of card height) with client name, service subtitle and a "Learn more" pill on the right. Rows can be dragged or flung (with inertia); a drag never triggers the card link. Keep the global pause button (WCAG 2.2.2) and the reduced-motion default (paused).
- Under 8 projects both rows show every project (the lower row is offset, reversed and aria-hidden); with 8 or more the projects split across the two rows. The full-bleed rows are the one intended exception to the Container width rule.
- Copy: eyebrow "Latest works" / "最新作品", title "Built to be seen. Made to perform." / "被看见，更被选择。" (`Home.work` in messages).

## Home "AI / people" section (Nov 2026)

- `home-ai.tsx`: left copy leads with reachability and stability (talk to a real person, no ticket portal; since 2018, 500+ clients), mentions AI only as "AI drafts, people review". Four points: direct contact, human review, long-term partner, teams across time zones. Copy in `Home.ai` (en + zh).
- Right side is `team-globe.tsx`: canvas-2D dotted globe (no three.js), land dots precomputed in `src/data/globe-land-dots.ts` from Natural Earth 110m. Green city markers with pulse, arcs from the Toronto HQ, drag to rotate (horizontal; vertical scroll still works), city chips rotate the globe to that city. Pause button (WCAG 2.2.2); reduced motion = no idle spin. Cities live in `CITY_COORDS` in `home-ai.tsx`, names in `Home.ai.globe.cities`.

## Enterprise page (Nov 30 2026) — REMOVED, merged into /fde (see below); rules on price and booking still apply

- `/enterprise` (`src/app/[locale]/enterprise/page.tsx`, copy in `Enterprise` messages) is the flagship service: Enterprise FDE + Production. First item in the header nav and footer. Replaces the old AI Agent Solutions page (`/ai-agent-solutions` now 301s here).
- Price is fixed per currency, not FX-converted: `PRICING.enterprise` + `enterpriseMonthly()` in `src/lib/pricing.ts`, rendered by `EnterprisePrice`. CAD for Canada (+ HST), USD everywhere else, never RMB. Year two (if the client continues) is 50% off.
- Enterprise is never priced by Momo / the quote engine. Every Enterprise CTA goes to `/fde#book`; the pricing page has an Enterprise block at the top.
- Call booking: `BookingCalendar` (client, `Booking` messages) → `GET /api/booking/slots` + `POST /api/booking`. Availability rules live in `src/lib/booking/slots.ts` (`BOOKING`: Mon–Fri 10:00–17:00 Toronto, 30 min, 24 h notice, 21 days; unit-tested). Bookings are stored in Strapi `call-bookings` (mooc-cms `api::call-booking`); the API re-checks the slot server-side (409 `slot_taken`). Emails go through SendGrid (`src/lib/email.ts`): visitor confirmation in their language with an .ics invite, plus an admin notification to `BOOKING_NOTIFY_EMAIL` (default info@moocads.com). A booking is saved even if email fails (`emailSent` stays false).

## FDE page (Nov 30 2026) — the flagship service page

- `/fde` (`src/app/[locale]/fde/page.tsx`, copy in `Fde` messages, meta `Meta.fde`, nav label `Nav.fde`) is the only page for Enterprise FDE + Production, presented as a 12-month outsourced production team with year two at 50% off or a system buyout. H1 = 'Your AI-native production team.' / '你的 AI 原生执行团队。'.
- The old `/enterprise` page was deleted (Nov 30 2026); `/enterprise` and `/ai-agent-solutions` permanently redirect to `/fde` (`LEGACY_REDIRECTS`). All CTAs that used `/enterprise` now use `/fde` or `/fde#book`. `Enterprise` messages, `Meta.enterprise` and `Nav.enterprise` were removed.
- First item in the header nav and the footer services list. Price via `EnterprisePrice` / `PRICING.enterprise`. Booking section uses `BookingCalendar sourcePage="/fde"`.
- Cases are anonymous until clients approve names/logos; in-progress or planned projects (bookkeeping agent, factory agent, TIDEA) are not shown as results. Don't use the "team shrank from ~20 to 2" line.
