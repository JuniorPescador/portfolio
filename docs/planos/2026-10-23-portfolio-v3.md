# Plan — portfolio v3 (issue #6)

Spec: `docs/specs/2026-10-23-portfolio-v3.md` (gate 1 approved 2026-10-23). Prototype: `docs/prototipos/portfolio-v3.html`.
Tn: `FEAT-004`. Branch: `feat/portfolio-v3`. Next.js 16.4.0 (read `node_modules/next/dist/docs/` before using an API).

## Architecture in three lines

- **Rule:** none — static marketing page, no use case.
- **Screen:** server components per section in `src/components/`; three tiny client islands (motion boot script in `<head>`, manifesto light-up, gallery controls). No composite (personal repo, no design-system package).
- **Data:** every text, number and link in `src/content/site.ts` (single source; also feeds JSON-LD and `/llms.txt`). No DB.

## Test strategy

The repo has no test runner and adding one for a static page is YAGNI. The **Red** block of each task is a shell check that fails before the change and passes after (a `grep` on the rendered HTML from `pnpm dev` on port 3050, or on a file). `pnpm typecheck` and `pnpm build` are the gates; layout is proven by `mede-lp.mjs` at 10 sizes.

Dev server for the checks: `pnpm dev --port 3050` (background). `H() { curl -s http://127.0.0.1:3050/; }`.

## File map

| Action | Path |
|---|---|
| change | `src/content/site.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/lib/seo.ts`, `src/app/llms.txt/route.ts`, `next.config.ts`, `package.json`, `pnpm-lock.yaml`, `src/app/opengraph-image.jpg`, `src/app/twitter-image.jpg` |
| rewrite | `src/components/{Nav,Hero,Manifesto,Services,Faq}.tsx` |
| create | `src/components/{Device,Projects,GalleryControls,ManifestoLight,Process,About,FinalCta,Footer}.tsx`, `src/lib/motion.ts`, `public/work/telas/*.webp` (5), `public/me/junior-teatro.webp`, `docs/cro/2026-10-23-portfolio-v3.md` |
| delete | `src/three/{NeuralSphere,Scene,shaders}.*`, `src/components/{Background,Contact,Cursor,Magnetic,Preloader,SectionLabel,SmoothScroll,Stack,Work}.tsx`, `src/lib/{store,useReady}.ts` |

No task is parallel: all of them touch `page.tsx` or `globals.css`.

## Tasks

### 1. Spec, prototype and task on record
- **Red:** `git ls-files docs/specs docs/prototipos | wc -l` → 0.
- **Green:** spec status → approved, with the operator's change to "Quem constrói" (no "há mais de 6 anos"; co-founder of Presenza Soluções and owner-partner of Pescador de Soluções, link masked as the name, URL kept in one place for the future domain). Stage spec, prototype (+ assets), plan, tn task.
- **Prove:** `git ls-files docs/specs docs/prototipos docs/planos | wc -l` → ≥ 10.
- **Commit:** `docs: portfolio v3 spec, prototype and plan (#6)`

### 2. Content model and assets
- **Red:** `grep -c "Quanto custa um projeto" src/content/site.ts` → 0; `ls public/work/telas 2>/dev/null | wc -l` → 0.
- **Green:** additive fields in `site.ts`: `hero.eyebrow` + `hero.variants` (a/b/c) + `hero.active`, `sections` titles, `services[].phrase`, `work[].media` (kind + screen), `manifesto` unchanged, `steps`, `about` (rich segments) + `companies` (name, url), `techSheet` (groups; `stack` derived from it), FAQ "Quanto custa um projeto?", `finalCta`. Copy screens and photo from the prototype folder to `public/`.
- **Prove:** `pnpm typecheck` → exit 0; the two Red checks → 1 and 5.
- **Commit:** `feat(content): v3 content model, project screens and photo (#6)`

### 3. Shell: tokens, glass, motion boot, nav and hero
- **Red:** `H | grep -c "que trabalham pela sua empresa"` → 0.
- **Green:** `globals.css` (tokens, glass + fallback, buttons, nav, hero, devices, numbers, motion incl. scroll-driven reveal and reduced motion); `layout.tsx` (system stack + Inter via `next/font` with `preload: false`, `themeColor #000`, `suppressHydrationWarning` on `<html>`, motion boot via `next/script` `beforeInteractive` from `src/lib/motion.ts`); `Device.tsx` (Laptop, Phone with `next/image`); new `Nav.tsx`, `Hero.tsx` (laptop screen `fetchPriority="high"`); `page.tsx` renders the new Nav + Hero.
- **Prove:** `pnpm typecheck` → 0; Red check → ≥ 1; `H | grep -c 'id="anima"'` → 1 (boot script in the HTML).
- **Commit:** `feat(ui): v3 shell — glass nav, hero with real screens, motion boot (#6)`

### 4. Projects gallery
- **Red:** `H | grep -c "Projetos que já rodam"` → 0.
- **Green:** `Projects.tsx` (cards from `site.work`, media by kind, glass caption, hue glow) + `GalleryControls.tsx` (client: dots, arrows, `aria-current`); `page.tsx` swaps `Work` for `Projects`.
- **Prove:** typecheck → 0; Red → ≥ 1; `H | grep -c 'class="cartao'` → 5.
- **Commit:** `feat(ui): projects gallery with glass captions (#6)`

### 5. Manifesto, services bento, how it starts
- **Red:** `H | grep -c "Como começa"` → 0.
- **Green:** `Manifesto.tsx` (words as spans, server) + `ManifestoLight.tsx` (client, scroll light-up; all lit without JS); `Services.tsx` (bento, glass tiles, icons); `Process.tsx` (3 steps).
- **Prove:** typecheck → 0; Red → ≥ 1; `H | grep -o 'class="w"' | wc -l` → 26.
- **Commit:** `feat(ui): manifesto light-up, services bento and process steps (#6)`

### 6. About, FAQ, final CTA, footer, SEO/GEO
- **Red:** `H | grep -c "sócio proprietário"` → 0; `curl -s :3050/llms.txt | grep -c "Pescador de Soluções"` → 0.
- **Green:** `About.tsx` (photo, bio from `about` segments, company link from `companies`, tech sheet), `Faq.tsx`, `FinalCta.tsx`, `Footer.tsx`; JSON-LD `worksFor` from `companies`; `/llms.txt` "Sobre" section.
- **Prove:** typecheck → 0; both Red checks → ≥ 1; `H | grep -c "há mais de 6 anos"` → 0; JSON-LD parses (`H | sed -n 's/.*application\/ld+json">\(.*\)<\/script>.*/\1/p' | node -e 'JSON.parse(require("fs").readFileSync(0))'` → exit 0).
- **Commit:** `feat(ui): about with tech sheet, FAQ, final CTA and footer (#6)`

### 7. Remove v1 3D and motion stack
- **Red:** `grep -c '"three"' package.json` → 1.
- **Green:** delete the files listed under "delete"; `pnpm remove three @react-three/fiber @react-three/drei @react-three/postprocessing postprocessing gsap @gsap/react lenis @types/three`; drop `transpilePackages` in `next.config.ts`.
- **Prove:** `pnpm typecheck` → 0; `pnpm build` → exit 0; `grep -rE "three|gsap|lenis" src` → nothing.
- **Commit:** `chore: drop the v1 3D and scroll libraries (#6)`

### 8. Share image
- **Red:** `shasum src/app/opengraph-image.jpg` equals the `origin/main` one.
- **Green:** render the built hero at 1200×630 (Chrome headless, text from the page itself) → `opengraph-image.jpg` and `twitter-image.jpg`; alt texts updated.
- **Prove:** `sips -g pixelWidth -g pixelHeight src/app/opengraph-image.jpg` → 1200×630; image looked at.
- **Commit:** `feat(seo): share image from the v3 hero (#6)`

### 9. Measure and conversion audit (prompt 6)
- **Red:** `ls docs/cro/2026-10-23-portfolio-v3.md` → missing.
- **Green:** on `pnpm build && pnpm start --port 3051`: `mede-lp.mjs` at 10 sizes; gzipped JS of `/` vs v2's 520 KB; LCP and CLS on a throttled phone (CDP: CPU ×4, slow 4G); the audit (path to WhatsApp, friction per step, unanswered doubts, trust signals → prioritized fixes, top 3, experiments with one metric each). Apply fixes that are copy-free and inside the approved design; list the rest.
- **Prove:** `mede-lp` → "nenhuma falha"; `curl -s -o /dev/null -w '%{http_code}' :3051/sitemap.xml` and `/llms.txt` and `/opengraph-image.jpg` → 200; numbers written in the audit file.
- **Commit:** `docs: v3 conversion audit and measurements (#6)`

### 10. Finalize (gate 2)
- `skill:finalizar`: full gates, traceability (`Closes #6`), three options for the operator. No push, no PR, no merge inside this plan.
