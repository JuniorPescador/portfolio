<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Gotchas

- 2026-12-08 — **Merging to `main` does not publish.** The site is a static export (`output: "export"`) served by the Cloudflare Pages project `junior-portfolio`, which is not linked to GitHub. Publish from a clean worktree of `origin/main` with `pnpm build && pnpm dlx wrangler pages deploy out --project-name junior-portfolio --branch main`, only with the operator's ok. Before that, `pnpm dlx wrangler pages dev out --port 8788` serves `out/` the way Pages does (`/en` → `en.html`, `/en/` → 308, `public/_headers`). Issue #24.
- 2026-10-28 — **A frozen animation clock keeps CSS fades at opacity 0 even after the hiding class is removed.** In a view that renders no frames, `document.timeline.currentTime` stays 0 and running transitions never end; every safety net must also `cancel()` them (`src/lib/motion.ts`). Proof: CDP `Animation.setPlaybackRate 0`, issue #12.
- 2026-12-08 — **Cloudflare holding the DNS does not mean Cloudflare hosts the site.** Until 2026-12-08 the zone `pescadordesolucoes.com` only had CNAME `junior` → `jjny5r6c.up.railway.app`; deleting the Railway service took the site down (SSL error on the custom domain). The public address `junior.pescadordesolucoes.com` is now a custom domain of the Pages project `junior-portfolio`; check where `junior` points (`dig +short junior.pescadordesolucoes.com CNAME`) before deleting any host. The local wrangler login has no DNS write scope: records and custom domains are changed in the Cloudflare dashboard. Issues #18, #24.
