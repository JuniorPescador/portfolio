# Portfolio v3 — redesign with the 7-prompt method

> Status: **approved at gate 1** on 2026-10-23 ("aprovado, top"), hero A, light Next.js without 3D. Issue #6.

## Objective

A portfolio that makes a company owner or manager trust Junior with an AI project in the first seconds and open a WhatsApp conversation. Dark, premium, in the style of Apple's iPhone Pro product pages, with elegant glass. Built by running the carousel's 7 prompts in order (steps 1–4 here; 5 = build plan, 6 = conversion audit before the PR, 7 = 30-day launch checklist).

## Context read

- Operator answers (2026-10-23): start from zero (v2 stays on `feat/portfolio-v2-champagne`); dark iPhone Pro style; audience = companies with a project; traffic = LinkedIn, Instagram, WhatsApp referrals, Google; "Apple always reminds me of an elegant glass effect — fit it in if you can".
- All copy and numbers come from `src/content/site.ts` (v1, approved and live). Live site: Railway, `portfolio-production-d345.up.railway.app`.
- Client file rules (agency dossier §10–11): his photo in natural colour; never B&W/sepia, never a halo or light ring around the head; no fishing imagery; nothing invented (no testimonials, clients or numbers he did not give).
- Measured: the current v2 build ships 520 KB of gzipped JS (9 chunks, three.js + R3F + postprocessing + GSAP + Lenis). The prototype's own JS is 1.9 KB gzipped.

## Decision

### Step 1 — site plan

- **Feeling in 3 s:** "this person ships real systems, in production — and has standards." Calm, precise, no hype.
- **Identity:** black `#000`; text `#f5f5f7`, secondary `#a1a1a6` (8.2:1), labels `#86868b` (5.8:1); one action colour, blue (`#0071e3` button, white text 4.7:1; `#2997ff` links, 7.0:1); a titanium gradient on the second line of headlines and on numbers. Type: the system stack (SF Pro on Apple devices, which is most of the Instagram/WhatsApp traffic) with Inter as the web font for everyone else.
- **Glass:** frosted panels (`backdrop-filter: blur(24px) saturate(170%)`) with a light rim drawn by a masked gradient border and a solid fallback where blur is unsupported. Used on: floating nav, secondary button, hero chips, numbers strip, project captions, service tiles, process steps, tech sheet, final CTA. Soft blue/violet ambient light sits behind glass so the blur has something to show. Measured contrast on real backgrounds: 7:1 to 15:1.
- **The product is the hero:** his real systems in device frames (laptop + phone) with live captures of Agentes, Trecho and Jornal IA — no generated images, no 3D.
- **Scroll narrative:** Hero (promise + proof) → Projects gallery → Manifesto → What I build (bento) → How it starts (3 steps) → Who builds (photo + tech sheet) → FAQ → Final CTA → Footer.
- **Tech (option A below):** Next.js, CSS and one small script; drop three, @react-three/*, postprocessing, gsap, lenis, the custom cursor and the preloader.

| | A. Light Next.js (recommended) | B. Next.js + 3D behind the hero | C. Plain static HTML |
|---|---|---|---|
| What changes | CSS + ~2 KB script; keep metadata, JSON-LD, llms.txt, sitemap, OG image | keeps one WebGL object behind the devices | no framework at all |
| Cost | rewrite the sections; delete the 3D files | keeps most of the v2's 520 KB gz of JS (the 3D libraries) on phones | rebuild SEO/GEO routes by hand |
| Risk | loses the 3D that marked v1/v2 | slow first screen on mid-range phones; competes with the real screens | drift from the repo's SEO setup |

### Step 2 — first screen (3 versions for A/B)

Visitor: on the phone, came from a post or a referral, deciding in seconds whether Junior is credible and relevant. Strongest proof without scrolling: real systems on screen + "Agentes · em produção". Action in under 10 s: WhatsApp (button in the hero and always in the nav).

| | Headline | Subheadline | Primary / secondary |
|---|---|---|---|
| **A · Result** (default) | Sistemas com IA / *que trabalham pela sua empresa.* | Agentes, automações e produtos com IA, do desenho ao deploy. Processos manuais de horas viram segundos. | Conversar no WhatsApp / Ver projetos |
| **B · Proof** | IA em produção. / *Não em apresentação.* | Agentes no WhatsApp, sistema de fábrica, gestão de frotas: soluções com IA rodando todos os dias, do desenho ao deploy. | Quero uma solução assim / Ver o que está no ar |
| **C · Pain** | Menos trabalho manual. / *Mais empresa.* | Agentes de IA e automações que atendem, organizam e preenchem sistemas por você, pelo WhatsApp que seu time já usa. | Contar meu problema / Ver projetos |

Supporting image: laptop with Agentes + phone with Trecho; numbers strip below (6+ years, 15+ projects, 5 companies, 11 bn tokens/month).

### Step 3 — motion

- One curve everywhere: `cubic-bezier(.16,1,.3,1)`; transform and opacity only.
- **Entrance (hero):** text rises 22 px with 80 ms stagger; devices rise and settle from 96.5 %. Fail-safe: content is visible by default; hidden only after JS confirms it can animate (`html.anima`), with 2.5 s and 5 s safety nets and `visibilitychange`.
- **Scroll:** sections reveal with a scroll-driven animation (`animation-timeline: view()`) — position decides the frame, so nothing can get stuck invisible; unsupported browsers show everything. The hero phone drifts up 56 px over the first 640 px (depth). The manifesto lights up word by word as you scroll (all lit without JS).
- **Hover / press:** buttons lighten, chevrons move 3 px, project screens scale 1.02 (hover devices only); every button scales to .97 when pressed.
- **Never moves:** body text once revealed, the CTA (no pulse, no magnet), numbers (no count-up), nav, contact details. No custom cursor, no preloader, no scroll hijacking.
- `prefers-reduced-motion` turns everything off. Phone budget: no WebGL, no animation library.

### Step 4 — copy

- Awareness: LinkedIn/Instagram = problem/solution-aware; WhatsApp referral = already knows him, checking credibility; Google = searching for "agente de IA para empresa" style terms.
- Objection per fold: "is it hype?" → hero + numbers; "has he done something like my case?" → projects; "does it fit my company?" → services; "how does it start, is it complicated?" → 3 steps; "who is he?" → photo, bio, tech sheet; price/how to hire → FAQ; final CTA.
- Texts are `site.ts` except the ones marked as proposed in the agency's `A-CONFIRMAR.md` (3 steps, the price FAQ, the final CTA line, hero versions B/C).
- **Change asked at gate 1 ("Quem constrói"):** drop "há mais de 6 anos"; say he is co-founder of Presenza Soluções and owner-partner of Pescador de Soluções, linking the latter by its name (the Railway URL stays in one place in `site.ts`, to be swapped for the custom domain).

## Out of scope

- English version; analytics/A-B tooling (decided in step 7); custom domain; the Next 16.4.0 → 16.4.1 security bump (separate PR); new photography or generated images.

## Done when

- `docs/prototipos/portfolio-v3.html` approved by the operator (gate 1).
- Built page: `node ~/.claude/skills/imt-landing-page/scripts/mede-lp.mjs <url> ".hero__acao .botao"` → 0 horizontal scroll and the hero button fully visible at all 10 sizes (prototype already passes: `medicao.txt` in the agency folder).
- `pnpm typecheck` and `pnpm build` green; JSON-LD parses, `/llms.txt`, `/sitemap.xml` and the OG image answer 200.
- Gzipped JS of the home page measured after the build and reported against the v2's 520 KB.
- LCP and CLS measured on a throttled phone (Chrome DevTools protocol: CPU ×4, slow 4G) and reported.

## Risks

- Scroll-driven animations: Chrome and Safari 26 animate; older browsers show static content (by design).
- Backdrop blur costs GPU on low-end Android; mitigated by the solid fallback and by keeping glass panels small and few per screen.
- Live captures go stale as the products change; recapture script kept in the agency folder.
- The Jornal IA capture shows third-party news imagery of the day.

## Issue

https://github.com/JuniorPescador/portfolio/issues/6 — tn `FEAT-004`.
