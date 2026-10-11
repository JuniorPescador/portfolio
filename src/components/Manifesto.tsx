"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

// words that get the serif-italic accent treatment
const ACCENT = new Set(["produção", "reais,", "receita"]);

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mf-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ".mf-text", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );

      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = Number(el.dataset.value);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 2.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
        });
      });

      gsap.fromTo(
        ".stat",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".stats", start: "top 85%" } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative px-5 py-20 md:px-10 md:py-48">
      <SectionLabel index="01">Manifesto</SectionLabel>

      <p className="mf-text mt-8 md:mt-12 max-w-6xl text-[clamp(1.8rem,4.6vw,4.4rem)] font-medium leading-[1.08] tracking-[-0.035em]">
        {site.manifesto.split(" ").map((w, i) => (
          <span key={i} className={`mf-word inline-block pr-[0.25em] ${ACCENT.has(w) ? "font-serif font-normal italic text-gradient" : ""}`}>
            {w}
          </span>
        ))}
      </p>

      <div className="stats mt-14 grid grid-cols-2 border-t border-line md:mt-36 md:grid-cols-4">
        {site.stats.map((s, i) => (
          <div key={s.label} className={`stat py-8 md:py-10 ${i % 2 === 1 ? "pl-6" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""}`}>
            <div className="flex items-baseline text-[clamp(3rem,7vw,6.5rem)] font-medium leading-none tracking-[-0.05em]">
              <span className="stat-num tabular-nums" data-value={s.value}>0</span>
              <span className="text-gradient">{s.suffix}</span>
            </div>
            <p className="mt-3 max-w-[14ch] text-sm text-mute">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
