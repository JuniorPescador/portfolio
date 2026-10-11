"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

// Native <details> keeps every answer in the HTML, so crawlers and answer engines can read it.
export function Faq() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-item",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: root.current, start: "top 75%" } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" ref={root} className="relative px-5 py-16 md:px-10 md:py-32">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="05">Perguntas frequentes</SectionLabel>
          <h2 className="mt-6 text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            Dúvidas <span className="font-serif font-normal italic text-mute">comuns</span>
          </h2>
        </div>

        <div className="rounded-3xl border border-line bg-ink/75 px-5 backdrop-blur-xl md:col-span-8 md:px-8">
          {site.faq.map((f) => (
            <details key={f.q} className="faq-item group border-b border-line last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium tracking-tight md:text-xl [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-colors group-open:border-white/30">
                  <span className="absolute h-px w-3 bg-fg" />
                  <span className="absolute h-3 w-px bg-fg transition-transform duration-500 ease-out-expo group-open:rotate-90 group-open:scale-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
