# Conversion audit — portfolio v3 (step 6 of the method, issue #6)

Date: 2026-10-23. Target: production build (`pnpm build && pnpm start`) on `feat/portfolio-v3`.
Conversion = the visitor opens a WhatsApp conversation (hero button, nav button, final call) or writes an e-mail.

## Measurements

| What | How | Result |
|---|---|---|
| Layout, 10 sizes 320×640 → 1600×1000 | `mede-lp.mjs` | horizontal scroll 0; hero button fully visible on the first screen at every size; no clipped text; every touch target ≥ 44 px |
| LCP / FCP / CLS, phone | Chrome DevTools protocol: 390×844 @3x, CPU ×4, slow 4G (150 ms, 1.6 Mbps), local server, 3 runs | LCP 0.93–0.95 s (laptop screen image), FCP 0.82–0.86 s, CLS 0 |
| JavaScript | gzip of every chunk in `.next/static/chunks` | v3 177 KB (7 files) vs v2 520 KB (9 files); 141 KB actually transferred on `/` |
| Routes | `curl` | `/`, `/sitemap.xml`, `/llms.txt`, `/opengraph-image.jpg`, `/robots.txt`, `/manifest.webmanifest` → 200 |
| Console | fresh tab, production | no messages |

The local server has no real network distance; on Railway add the round trip to the region.

## Path to the conversion

1. **Arrival** (LinkedIn, Instagram, WhatsApp referral, Google; mostly phone). The share image now shows the v3 hero, so the link preview matches the page.
2. **Hero**: promise, sub, WhatsApp button + "Ver projetos". The nav keeps a WhatsApp button on screen for the whole page.
3. **Projects**: five real systems with metric and link (opens in a new tab, the portfolio stays open).
4. **Manifesto → services → how it starts → who builds → FAQ → final call.**
5. **WhatsApp** opens with the greeting already typed.

## Friction and open doubts

| # | Where | Friction or doubt | Evidence |
|---|---|---|---|
| F1 | whole page | **Nothing is measured.** No analytics, and every WhatsApp button sends the same greeting: there is no way to know which button or which hero version brought a conversation. | no analytics script; one `site.whatsapp.message` |
| F2 | hero | The strongest third-party proof (3× champion, Marcas de Destaque RTI) only appears in the 5th project card and in the bio. | gallery order, `site.workOrder` |
| F3 | before the click | "How much does it cost?" is answered with "depends"; "how fast do you reply?" is not answered at all. | FAQ |
| F4 | desktop | WhatsApp is the only contact above the fold; on a desktop without WhatsApp Web signed in, `wa.me` is a dead end. E-mail only shows in the final call and FAQ. | hero, nav |
| F5 | all | No testimonial or client logo (none was given; inventing one is out). Trust rests on projects, numbers and the award. | dossier |
| F6 | tab icon | Still the v1 violet sphere (does not match v3), and `icon.png` is 133 KB, fetched twice on a phone (266 KB, more than all the page's images). | `src/app/icon.png`, network log |
| F7 | consistency | The SEO description and the first FAQ answer still say "6 anos de experiência", which the operator removed from "Quem constrói". | `site.seo.description`, `site.faq[0]` |

## Fixed during this audit (inside the approved design, no copy change)

- **LCP 2.53 s → 0.93 s:** the devices no longer fade in (they only rise); Chrome was counting the LCP at the end of the 1.3 s fade.
- **Touch targets:** the "Pescador de Soluções" link in the bio and the e-mail link in the final call now reach 44 px.

## Improvements by priority (need the operator's yes or data)

1. **Measure WhatsApp clicks per button and per hero version (F1).** Cheapest option, no third-party script: a different greeting per entry point (e.g. "…vi seu portfólio (topo)" / "(menu)" / "(final)") so each conversation shows where it came from. Optional next step: a privacy-friendly counter (Cloudflare Web Analytics or Plausible) — LGPD note on the page if added.
2. **Third-party proof in the hero (F2):** swap the second hero chip ("Trecho · web + app do motorista") for "3× campeão · Marcas de Destaque RTI" (real data already on the site).
3. **Answer the two doubts before the click (F3):** a reply-time line under the hero button and, if there is one, a starting price or how the price is formed. Needs his data.
4. **Desktop contact (F4):** "ou escreva para …" under the hero button on screens ≥ 1024 px.
5. **New tab icon (F6)** matching v3, under 10 KB.
6. **Align "6 anos" (F7)** with what he decided for the bio.

## Experiments, in order (one at a time; with little traffic, one week each instead of a split)

| # | Experiment | Metric | Stop rule |
|---|---|---|---|
| E1 | Hero A → B → C (`site.hero.active`, one week each) | WhatsApp conversations started per week, by greeting tag | keep the version with the most conversations after 3 weeks; ties keep A |
| E2 | Hero chip: Trecho vs RTI award | same | keep the winner after 2 weeks |
| E3 | E-mail line under the hero button on desktop | e-mails + conversations from desktop per week | drop it if e-mails stay at zero after 2 weeks |
