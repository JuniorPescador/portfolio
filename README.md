# portfolio

Personal portfolio — Junior Pescador, AI Engineer.

Dark, minimal, animated. Hero is a living "neural sphere" (custom GLSL blob + pulsing particle network) built with React Three Fiber.

## Stack

Next.js · React Three Fiber · drei · postprocessing · GSAP + ScrollTrigger · Lenis · Tailwind v4

## Run

```bash
pnpm install
pnpm dev
```

## Edit content

Every text, project, stat and link lives in `src/content/site.ts`.

## Structure

- `src/three/` — WebGL scene, neural sphere, shaders
- `src/components/` — sections (Hero, Manifesto, Services, Work, Stack, Contact) + cursor, preloader, smooth scroll
- `src/lib/store.ts` — shared scroll/pointer state read by the 3D loop
