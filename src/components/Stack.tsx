"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

function Row({ items, reverse = false }: { items: readonly string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden">
      <div
        className="marquee-track flex shrink-0 items-center gap-10 pr-10"
        style={{ ["--marquee-duration" as string]: "40s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[clamp(2.5rem,7vw,7rem)] font-medium tracking-[-0.05em]">
            <span className={i % 3 === 1 ? "font-serif font-normal italic text-mute" : ""}>{t}</span>
            <span className="h-3 w-3 rotate-45 bg-gradient-to-br from-violet to-cyan md:h-4 md:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    // skew the marquee by scroll velocity
    const skew = gsap.quickTo(".stack-rows", "skewX", { duration: 0.5, ease: "power3" });
    const st = ScrollTrigger.create({
      trigger: root.current,
      onUpdate: (self) => skew(gsap.utils.clamp(-12, 12, self.getVelocity() / -250)),
    });
    return () => st.kill();
  }, []);

  const half = Math.ceil(site.stack.length / 2);
  return (
    <section ref={root} className="relative overflow-hidden border-y border-line bg-ink/40 py-12 backdrop-blur-sm md:py-24">
      <p className="mb-6 md:mb-10 px-5 font-mono text-xs uppercase tracking-[0.25em] text-mute md:px-10">
        <span className="text-fg">04</span> — Ferramentas do dia a dia
      </p>
      <div className="stack-rows flex flex-col gap-4">
        <Row items={site.stack.slice(0, half)} />
        <Row items={site.stack.slice(half)} reverse />
      </div>
    </section>
  );
}
