"use client";

import { useEffect } from "react";

/** Lights the manifesto word by word as it scrolls through the screen. Without JS (or with reduced motion) every word stays lit. */
export function ManifestoLight({ targetId }: { targetId: string }) {
  useEffect(() => {
    const p = document.getElementById(targetId);
    const secao = p?.closest(".manifesto");
    if (!p || !secao || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const palavras = Array.from(p.querySelectorAll<HTMLElement>(".w"));
    secao.classList.add("acende");
    let raf = 0;
    const pinta = () => {
      raf = 0;
      const r = p.getBoundingClientRect();
      const vh = window.innerHeight;
      const progresso = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(progresso * palavras.length);
      palavras.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    const agenda = () => {
      if (!raf) raf = requestAnimationFrame(pinta);
    };
    window.addEventListener("scroll", agenda, { passive: true });
    window.addEventListener("resize", agenda, { passive: true });
    pinta();
    return () => {
      window.removeEventListener("scroll", agenda);
      window.removeEventListener("resize", agenda);
      cancelAnimationFrame(raf);
      secao.classList.remove("acende");
    };
  }, [targetId]);

  return null;
}
