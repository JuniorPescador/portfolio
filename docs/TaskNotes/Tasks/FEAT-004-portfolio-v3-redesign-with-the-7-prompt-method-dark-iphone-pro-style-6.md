---
uid: feat-004
status: in-progress
priority: high
scheduled: 2026-10-23
pomodoros: 0
createdBy: JuniorPescador
firstStartedAt: 2026-10-23T11:44:38.728495Z
tags:
- task
- feat
ai:
  parallelParts: 0
  needsReview: true
  uncertainty: med
  hintsInferred: false
---

# Portfolio v3 — redesign with the 7-prompt method, dark iPhone Pro style (#6)

Mirror of https://github.com/JuniorPescador/portfolio/issues/6 — portfolio redesigned from scratch with the 7-step method from the carousel (plan, hero, motion, copy, build, conversion audit, launch), dark iPhone Pro page style, for companies with a project. v2 (#5) stays on its branch.

## Subtasks

- [x] Steps 1–4: design spec + static HTML prototype
- [x] Gate 1: prototype approved by the operator
- [x] Step 5: build plan (`docs/planos/2026-10-23-portfolio-v3.md`)
- [x] 1. Spec, prototype and task on record
- [x] 2. Content model and assets
- [x] 3. Shell: tokens, glass, motion boot, nav and hero
- [x] 4. Projects gallery
- [x] 5. Manifesto, services bento, how it starts
- [x] 6. About, FAQ, final CTA, footer, SEO/GEO
- [x] 7. Remove v1 3D and motion stack
- [x] 8. Share image
- [x] 9. Measure and conversion audit (step 6)
- [x] 10. Finalize (gate 2): PR with Closes #6
- [ ] Step 7: 30-day launch checklist

## Notes

- 2026-10-23: operator chose v3 from zero, dark iPhone Pro style, audience = companies with a project (WhatsApp), traffic = LinkedIn, Instagram, WhatsApp referrals, Google.
- 2026-10-23: prototype `docs/prototipos/portfolio-v3.html` + draft spec `docs/specs/2026-10-23-portfolio-v3.md`. Measured 10 sizes (no horizontal scroll, hero CTA on first screen), glass contrast 7–15:1. Waiting for gate 1; open decisions in the agency folder (`clientes/PESCADOR-J-LTDA/site/portfolio/2026-10-23_redesign/A-CONFIRMAR.md`).
- 2026-10-23: gate 1 approved ("aprovado, top"), hero A, light Next.js without 3D. Change asked: "Quem constrói" without "há mais de 6 anos", plus co-founder of Presenza Soluções and owner-partner of Pescador de Soluções (link masked as the name).
- 2026-10-23: tasks 1–9 committed. Production build measured: 10 sizes clean, LCP 0.93 s / CLS 0 on a throttled phone, JS 177 KB gz (v2: 520 KB). Conversion audit in `docs/cro/2026-10-23-portfolio-v3.md`. Waiting for gate 2.
- 2026-10-23: operator added the Presenza link (https://presenzasolucoes.com/) and approved publishing ("pode seguir sem me mostrar"). PR https://github.com/JuniorPescador/portfolio/pull/8 opened (Closes #6). House gate: gitleaks, install, typecheck and build green; no test script in this repo. Step 7 (30-day launch plan) after it is live.
