"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { useReady } from "@/lib/useReady";
import { Magnetic } from "./Magnetic";
import { scrollToHash } from "./Nav";

function Chars({ text, className = "", charClassName = "" }: { text: string; className?: string; charClassName?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, w, words) => (
        <span key={w} className={`inline-block whitespace-nowrap ${charClassName && w < words.length - 1 ? "mr-[0.12em]" : ""}`}>
          {word.split("").map((c, i) => (
            <span key={i} className={`hero-char inline-block will-change-transform ${charClassName}`} style={charClassName ? { animationDelay: `${-(w * 6 + i) * 0.45}s` } : undefined}>
              {c}
            </span>
          ))}
          {w < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const ready = useReady();

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".hero-char", { yPercent: 120, rotate: 8 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.022 })
        .fromTo(".hero-fade", { y: 24, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.08 }, "-=1.0")
        .fromTo(".hero-line", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, "-=1.2");

      // parallax out while scrolling away
      gsap.to(".hero-inner", {
        yPercent: -25,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const [l1, l2, l3] = site.hero.lines;

  return (
    <section id="top" ref={root} className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-28 md:px-10 md:pb-14 md:pt-32">
      <div className="hero-inner">
        <p className="hero-fade mb-5 md:mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mute opacity-0">
          <span className="h-px w-8 bg-gradient-to-r from-violet to-cyan" />
          {site.hero.kicker}
        </p>

        <h1 className="text-[clamp(3.2rem,11vw,11.5rem)] font-medium leading-[0.86] tracking-[-0.055em]">
          <span className="sr-only">{site.name}, {site.role}: </span>
          <span className="mask"><Chars text={l1} /></span>{" "}
          <span className="mask"><Chars text={l2} className="text-mute" /></span>{" "}
          <span className="mask mask-deep pr-4">
            <Chars text={l3} className="font-serif italic font-normal tracking-[-0.03em]" charClassName="text-gradient -mx-[0.1em] -mb-[0.3em] px-[0.1em] pb-[0.3em]" />
          </span>
        </h1>

        <div className="hero-line mt-6 md:mt-10 h-px w-full origin-left bg-line" />

        <div className="mt-6 flex flex-col gap-6 md:mt-8 md:gap-8 md:flex-row md:items-end md:justify-between">
          <p className="hero-fade max-w-md text-balance text-base leading-relaxed text-mute opacity-0 md:text-lg">{site.hero.sub}</p>

          <div className="hero-fade flex items-center gap-4 opacity-0">
            <Magnetic>
              <button
                onClick={() => scrollToHash("#contato")}
                className="group relative overflow-hidden rounded-full bg-fg px-7 py-4 text-sm font-medium text-ink"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-violet via-cyan to-pink transition-transform duration-700 ease-out-expo group-hover:translate-y-0" />
                <span className="relative flex items-center gap-2">
                  Iniciar um projeto
                  <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => scrollToHash("#projetos")} className="rounded-full border border-line px-7 py-4 text-sm text-fg/80 backdrop-blur-md transition-colors hover:border-white/30 hover:text-fg">
                Ver projetos
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="hero-fade pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-mute opacity-0 md:flex">
        <span>Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrolldot_1.8s_ease-in-out_infinite] bg-fg" />
        </span>
      </div>
      <style>{`@keyframes scrolldot{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
