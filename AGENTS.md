<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Gotchas

- 2026-10-28 — **Merging to `main` does not publish.** The Railway service `portfolio` (project `portfolio`, workspace "Alana Fachini's Projects") is not linked to GitHub; v3 sat merged for 5 days while v1 stayed live. Publish from a clean worktree of `origin/main` with `railway up --ci -p 06dfdb1b-1ba7-444f-b09a-fbe611a2e83b -s 757aec29-b83a-4e97-9ce5-34541f1f04ac -e 6107a05c-0f9a-4f2e-a0bc-d692efb9ad2e`, only with the operator's ok. Proof: deployment `eb22386e` (2026-10-28) after `0441aeed` (2026-10-11).
- 2026-10-28 — **A frozen animation clock keeps CSS fades at opacity 0 even after the hiding class is removed.** In a view that renders no frames, `document.timeline.currentTime` stays 0 and running transitions never end; every safety net must also `cancel()` them (`src/lib/motion.ts`). Proof: CDP `Animation.setPlaybackRate 0`, issue #12.
- 2026-11-30 — **The public address is `junior.pescadordesolucoes.com`; Railway's own address redirects to it (`next.config.ts`).** DNS lives on Cloudflare (zone `pescadordesolucoes.com`): CNAME `junior` → `jjny5r6c.up.railway.app` plus TXT `_railway-verify.junior`, both "DNS only" so Railway issues the certificate. The local wrangler login has no DNS write scope: records are created in the Cloudflare dashboard. Issue #18.
