"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Magnetic } from "./Magnetic";
import { scrollToHash } from "./Nav";

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ct-char",
        { yPercent: 120, rotate: 6 },
        { yPercent: 0, rotate: 0, duration: 1.4, ease: "expo.out", stagger: 0.025, scrollTrigger: { trigger: ".ct-title", start: "top 85%" } },
      );
      gsap.fromTo(
        ".ct-fade",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".ct-title", start: "top 70%" } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const split = (t: string, extra = "") =>
    t.split(" ").map((word, w, words) => (
      <span key={w} className={`inline-block whitespace-nowrap ${extra && w < words.length - 1 ? "mr-[0.12em]" : ""}`}>
        {word.split("").map((c, i) => (
          <span key={i} className={`ct-char inline-block ${extra}`} style={extra ? { animationDelay: `${-(w * 6 + i) * 0.45}s` } : undefined}>
            {c}
          </span>
        ))}
        {w < words.length - 1 && "\u00A0"}
      </span>
    ));

  return (
    <section id="contato" ref={root} className="relative flex flex-col justify-between px-5 pb-8 pt-20 md:min-h-[100svh] md:px-10 md:pt-32">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="ct-fade mb-8 font-mono text-xs uppercase tracking-[0.25em] text-mute">05 — Contato</p>
        <h2 className="ct-title text-[clamp(3.4rem,13vw,14rem)] font-medium leading-[0.85] tracking-[-0.06em]">
          <span className="mask">{split("Vamos construir")}</span>
          <span className="mask mask-deep font-serif font-normal italic">
            {split("o futuro?", "text-gradient -mx-[0.1em] -mb-[0.3em] px-[0.1em] pb-[0.3em]")}
          </span>
        </h2>

        <div className="ct-fade mt-10 md:mt-14 flex flex-col items-center gap-5 sm:flex-row">
          <Magnetic strength={0.5}>
            <a
              href={`https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`}
              target="_blank"
              rel="noreferrer"
              data-cursor="falar"
              className="group relative grid h-40 w-40 place-items-center overflow-hidden rounded-full bg-fg text-ink md:h-48 md:w-48"
            >
              <span className="absolute inset-0 scale-0 rounded-full bg-gradient-to-br from-violet via-cyan to-pink transition-transform duration-700 ease-out-expo group-hover:scale-100" />
              <span className="relative text-sm font-medium">Fale comigo ↗</span>
            </a>
          </Magnetic>
          <button onClick={copy} className="ct-fade group flex items-center gap-3 rounded-full border border-line bg-ink/60 px-6 py-3 font-mono text-sm text-fg/70 backdrop-blur-md transition-colors hover:text-fg">
            {copied ? "copiado ✓" : site.email}
            <span className="text-xs opacity-60 group-hover:opacity-100">{copied ? "" : "copiar"}</span>
          </button>
        </div>
      </div>

      <footer className="ct-fade mt-16 md:mt-20 flex flex-col gap-6 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-mute md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {site.name}. Feito com código e Monster.</span>
        <div className="flex gap-6">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group relative transition-colors hover:text-fg">
              {s.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-fg transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </div>
        <button onClick={() => scrollToHash("#top")} className="text-left transition-colors hover:text-fg md:text-right">
          Voltar ao topo ↑
        </button>
      </footer>
    </section>
  );
}
