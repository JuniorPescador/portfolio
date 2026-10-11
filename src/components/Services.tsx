"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

export function Services() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".svc-row",
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".svc-list", start: "top 80%" } },
      );
      gsap.fromTo(
        ".svc-title-char",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.02, scrollTrigger: { trigger: root.current, start: "top 70%" } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="servicos" ref={root} className="relative px-5 py-16 md:px-10 md:py-40">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel index="02">Serviços</SectionLabel>
          <h2 className="mt-8 text-[clamp(2.6rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.05em]">
            <span className="mask">
              {"O que eu".split("").map((c, i) => (
                <span key={i} className="svc-title-char inline-block">{c === " " ? " " : c}</span>
              ))}
            </span>
            <span className="mask font-serif font-normal italic text-mute">
              {"construo".split("").map((c, i) => (
                <span key={i} className="svc-title-char inline-block">{c}</span>
              ))}
            </span>
          </h2>
        </div>
        <p className="max-w-sm text-mute">Da estratégia ao deploy. Eu desenho a arquitetura, escrevo o código e coloco no ar — com métricas pra provar o resultado.</p>
      </div>

      <div className="svc-list mt-12 md:mt-20 border-t border-line" onMouseLeave={() => setActive(null)}>
        {site.services.map((s, i) => {
          const on = active === i;
          return (
            <div
              key={s.id}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(on ? null : i)}
              data-cursor="ver"
              className="svc-row group relative overflow-hidden border-b border-line"
            >
              <div
                className="absolute inset-0 origin-bottom bg-gradient-to-r from-violet/15 via-cyan/10 to-transparent transition-transform duration-700 ease-out-expo"
                style={{ transform: on ? "scaleY(1)" : "scaleY(0)" }}
              />
              <div className="relative grid grid-cols-12 items-center gap-3 py-6 md:gap-4 md:py-10">
                <span className="col-span-2 font-mono text-xs text-mute md:col-span-1">{s.id}</span>
                <h3
                  className="col-span-10 text-[clamp(1.6rem,4vw,3.6rem)] font-medium tracking-[-0.04em] transition-transform duration-700 ease-out-expo md:col-span-5"
                  style={{ transform: on ? "translateX(1.5rem)" : "translateX(0)" }}
                >
                  {s.title}
                </h3>
                <p
                  className="col-span-12 text-mute transition-all duration-700 ease-out-expo md:col-span-4"
                  style={{ opacity: on ? 1 : 0.75 }}
                >
                  {s.desc}
                </p>
                <div className="col-span-12 flex flex-wrap gap-2 md:col-span-2 md:justify-end">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-mute">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
