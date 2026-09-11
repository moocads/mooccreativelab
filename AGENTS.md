# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Mooc Homepage Direction

- The approved visual target is `/Users/mikema/.codex/generated_images/01a0270f-b737-7012-963b-f574a1ea847b/exec-2e8e400d-ebb5-476a-b986-9d423de803be.png` for the hero, combined with the lower-page structure from `exec-f3dbfa5c-05f0-4196-8338-6c5aacdd770b.png`.
- Use the supplied local `Unbounded-Black.ttf` and `Unbounded-Bold.ttf` files for display text. Do not substitute a similar display font.
- Use Ubuntu Sans for navigation, body copy, and controls.
- Keep the hero sparse: giant DESIGN / AUTOMATE typography, one central translucent Mooc arch, restrained supporting copy, and no first-viewport marquee or UI-card collage.
- The central arch should rotate gently, react to pointer movement, shift gloss/color over time, and hand off into the next section on scroll. Respect reduced-motion preferences.
- Brand colors are blue `#2A3D97`, green `#329D48`, light neutral `#DFE2EE`, body `#3F495E`, and rare red `#E52D1F`.
- Phase one is an English static homepage prototype. Do not add Strapi or modify the existing production website.
- The updated hero object direction is a thick circular ring: light-gray porous concrete on top, with reflective gold starting at the bottom and climbing upward in an irregular wrapping boundary. Preserve real 3D depth, continuous 360-degree drag rotation, gentle idle rotation, touch support, and reduced-motion behavior.
- Rebuild the ring in two approval-gated stages. Stage one is shape only: a solid thick annular disc with a cut-out center, relatively flat front/back faces, visible straight sidewalls, narrow chamfers, irregular stone-like edge damage, and clear angular edges rather than a rounded torus cross-section. Do not add the final concrete or gold materials until the user approves front silhouette, hole size, thickness, and edge treatment. Stage two uses opaque rough light-gray concrete and rough cast gold, with gold wrapping upward from below.
- The approved v2 annular-disc shape is locked. For the photoreal material pass, use `public/textures/rock_39-bump.png` as non-color rock height detail and target real layered stone rather than generic concrete pores. The gold reference is a natural raw gold nugget: multi-scale craggy relief, irregular micro-facets, varied roughness and dark/bright gold variation, never polished, transparent, plastic, or uniformly smooth.
- The user-supplied `golden-ratio-hollow-disk.glb` is now the approved website replacement asset. Preserve its single opaque mesh and embedded base-color, metallic/roughness, and bump textures; do not recreate the old two-layer shader-discard material split. Keep the existing centered drag, touch, idle rotation, and reduced-motion behavior.
- For the texture-v2 pass, keep the `golden-ratio-hollow-disk.glb` geometry and proportions unchanged. Use the complete `concrete_layers_02` PBR source set for light-gray layered concrete, bake height detail into normals rather than displacing vertices, and target the supplied hoop reference's soft white studio lighting and fine irregular raw-gold wrinkles. The website asset is `public/models/golden-ratio-hollow-disk-texture-v2.glb`.
- The current website hero asset is `public/models/golden-ratio-hollow-disk-2.glb`: preserve its geometry and proportions, opaque rough `cast-indigo` material, and built-in `COLOR_0` blue-bottom gradient. Do not replace its vertex colors with the earlier concrete/gold baked textures unless the user explicitly asks to revert.
- Animate the indigo gradient continuously in the website shader without changing the GLB geometry: each 10–16 second cycle must immediately flow into the next with no dwell, while both direction and blue coverage change independently. Keep coverage between 50% and 80%. The white-to-pale-blue-to-indigo transition itself must extend across a long section of the ring rather than appearing as a narrow feathered boundary. Keep the gradient static when `prefers-reduced-motion` is active, and keep gradient motion independent from pointer and idle object rotation.
