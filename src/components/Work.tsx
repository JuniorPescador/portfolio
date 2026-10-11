"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

type Project = (typeof site.work)[number];

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * 10);
      rx(-(py - 0.5) * 10);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    };
    const reset = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, []);

  const h = p.hue;
  return (
    <article
      ref={ref}
      data-cursor={p.url ? "abrir" : undefined}
      className="work-card group relative flex min-h-[26rem] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-line bg-ink-2 p-6 [transform-style:preserve-3d] sm:w-[60vw] md:aspect-[4/5] md:h-[60vh] md:w-auto md:p-8"
      style={{ perspective: 1000 }}
    >
      {p.url && (
        <a href={p.url} target="_blank" rel="noreferrer" className="absolute inset-0 z-10" aria-label={`Abrir ${p.title}`} />
      )}
      {/* generative cover */}
      <div
        className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `radial-gradient(60% 50% at 30% 30%, hsl(${h} 90% 60% / .55), transparent 70%),
            radial-gradient(50% 60% at 80% 70%, hsl(${h + 50} 90% 55% / .45), transparent 70%),
            radial-gradient(40% 40% at 60% 20%, hsl(${h - 40} 90% 65% / .35), transparent 70%)`,
          filter: "blur(20px) saturate(1.2)",
        }}
      />
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.12), transparent 60%)" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-fg/70">
        <span>{String(i + 1).padStart(2, "0")} / {String(site.work.length).padStart(2, "0")}</span>
        <span>{p.year}</span>
      </div>

      {/* thumbnail */}
      <div className="relative mt-4 [transform:translateZ(24px)]">
        <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-white/10 bg-ink shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:scale-[1.02]">
          <Image src={p.image} alt={`Tela do ${p.title}`} fill sizes="(min-width: 768px) 40vh, 80vw" className="object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        </div>
      </div>

      <div className="relative mt-auto pt-4 [transform:translateZ(40px)]">
        <span className="mb-3 inline-block rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-fg/80 backdrop-blur">
          {p.metric}
        </span>
        <h3 className="text-[clamp(2.6rem,12vw,4rem)] font-medium leading-none tracking-[-0.06em] md:text-[6vh]">{p.title}</h3>
        <p className="mt-2 font-serif text-xl italic text-fg/85">{p.category}</p>
        <p className="mt-3 line-clamp-3 max-w-xs text-sm text-fg/80">{p.desc}</p>
      </div>
    </article>
  );
}

export function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      // cards drift slightly at different speeds while the track moves
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((c, i) => {
        gsap.fromTo(c, { y: i % 2 ? 24 : -12 }, { y: i % 2 ? -24 : 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
      });
      gsap.to(".work-progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="projetos" ref={root} className="relative overflow-hidden py-16 md:flex md:h-screen md:flex-col md:justify-center md:pb-0 md:pt-16">
      <div className="mb-8 flex items-end justify-between px-5 md:mb-14 md:px-10">
        <div>
          <SectionLabel index="03">Projetos selecionados</SectionLabel>
          <h2 className="mt-6 text-[clamp(2.4rem,5vw,5rem)] font-medium leading-[0.9] tracking-[-0.05em]">
            Trabalho que <span className="font-serif font-normal italic text-gradient">gera resultado</span>
          </h2>
        </div>
        <div className="hidden w-48 md:block">
          <div className="h-px w-full bg-line">
            <div className="work-progress h-px w-full origin-left scale-x-0 bg-gradient-to-r from-violet to-cyan" />
          </div>
        </div>
      </div>

      <div ref={track} className="flex gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:gap-8 md:overflow-visible md:px-10 md:pb-0">
        {site.work.map((p, i) => (
          <Card key={p.title} p={p} i={i} />
        ))}
        <div className="flex w-[60vw] shrink-0 items-center justify-center md:w-[28vw]">
          <p className="text-center font-serif text-3xl italic text-mute">
            e outros
            <br />
            <span className="text-fg">em produção.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
