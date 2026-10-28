---
uid: bug-002
status: in-progress
priority: high
scheduled: 2026-10-28
pomodoros: 0
createdBy: JuniorPescador
firstStartedAt: 2026-10-28T20:44:05.801657Z
tags:
- task
- bug
ai:
  parallelParts: 0
  needsReview: false
  uncertainty: low
  hintsInferred: false
---

# Hero text can stay invisible when the page renders no frames (#12)

Mirror of https://github.com/JuniorPescador/portfolio/issues/12 — with a frozen document timeline the hero entrance transitions stay at opacity 0; the 5 s net removes html.anima but does not cancel running transitions.

## Subtasks

- [x] Red: CDP check with Animation.setPlaybackRate 0 shows h1 opacity 0 after 6 s
- [x] Fix src/lib/motion.ts: give up animating at 0.4 s if the animation clock has not moved; cancel running transitions in every net
- [x] Prove frozen and normal cases; typecheck, test, build
- [x] PR with Closes #12

## Notes

- 2026-10-28: found while checking v3 live after the first publish.
- 2026-10-28: frozen clock (CDP Animation.setPlaybackRate 0): before, h1 opacity 0 at 6.5 s; after, opacity 1 from 0.45 s. Normal tab: the approved entrance still plays (0 → 1 in ~1 s). A first attempt (add `anima` inside the first rAF) killed the entrance in normal tabs and was dropped.
- 2026-10-28: operator: "Abrir o PR". PR https://github.com/JuniorPescador/portfolio/pull/13 (Closes #12); kit portao green with receipt. Publishing to Railway after merge needs the operator's ok.
