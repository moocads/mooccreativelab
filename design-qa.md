# Design QA

## Scope

- Product: Mooc Creative Lab English marketing website
- Framework: Next.js 15 App Router with strict TypeScript
- Styling: Tailwind CSS v4 with CSS-first theme tokens
- Motion: Framer Motion plus the retained Three.js hero interaction
- UI: shadcn/ui primitives and Lucide icons

## Visual sources

- Approved Mooc hero composition and existing local brand direction
- Existing interactive ring asset: `public/models/golden-ratio-hollow-disk-2.glb`
- Approved three-column `What we build` service composition
- Final 4:5 service assets for Websites, Ecommerce, and AI Agent Solutions in `public/assets/home/services/`
- Live case-study sources captured from ZGrowth BVI, Glacier Fresh Business, Kanae Cafe, and MakiMart

## Tested viewports

- Desktop: 1504 x 1046
- Desktop: 1440 x 1000
- Mobile: 390 x 844

## Routes reviewed

- `/`
- `/websites`
- `/websites/company-landing-pages`
- `/websites/restaurant-websites`
- `/websites/franchise-websites`
- `/websites/web3-websites`
- `/websites/construction-company-websites`
- `/ecommerce`
- `/ai-agent-solutions`
- `/works`
- `/works/z-growth-bvi`
- `/works/glacier-fresh-business`
- `/works/kanae-cafe`
- `/works/makimart`
- `/inquiry`

## Interaction checks

- Desktop and mobile navigation
- Fixed desktop and mobile navigation remains visible across page scroll
- Mobile navigation opens below the fixed header without clipping page content
- Current Three.js pointer, drag, idle, and reduced-motion behavior retained
- Three-column service reveal sequence and full-card destination links
- Desktop service grid at 1440 x 1000 and stacked service cards at 390 x 844
- Consistent 4:5 image crops, column dividers, typography, and responsive label wrapping
- Works sticky scroll transitions and project links
- Inquiry five-step progression, field validation, back/next controls, and review state
- Responsive image crops and `next/image` rendering

## Issues fixed during QA

- Replaced green UI accents and near-black surfaces with the approved brand-blue, pale-blue, and white system
- Preserved original service-image colors, including the green Shopify mark and in-image performance indicators
- Reduced global page and section heading scales, relaxed line-height, and shortened high-density English headings
- Added fixed-header spacing so hero and page content are not hidden behind navigation
- Replaced the oversized sequential homepage service panels with the approved compact three-column composition
- Standardized all three service visuals to matching 4:5 dimensions and a shared light studio palette
- Preserved legible two-line wrapping for the AI service title and descriptor on desktop and mobile
- Confirmed the stacked mobile layout has no horizontal overflow
- Removed mobile hero overlap between supporting copy and the primary CTA
- Hid nonessential hero qualifiers at narrow mobile widths
- Tightened the first Works case-study title wrapping
- Corrected Apple logo intrinsic dimensions to eliminate the Next.js image warning
- Removed nonessential decorative CSS circles from the closing CTA

## Verification

- No raw `<img>` elements
- No explicit or implicit `any` types
- No new browser warnings or errors in the final reviewed state
- Production build generates the required static client and Sites handoff artifacts
- Sites worker test suite passes

Final result: passed
