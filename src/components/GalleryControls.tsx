"use client";

import { useEffect, useState } from "react";
import { Chevron } from "./Icons";

/** Dots and arrows for the projects gallery. The gallery itself is a native scroll-snap track (swipe works without JS). */
export function GalleryControls({ trackId, labels }: { trackId: string; labels: string[] }) {
  const [atual, setAtual] = useState(0);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(false);

  const trilho = () => document.getElementById(trackId);
  const passo = (g: HTMLElement) => {
    const [a, b] = Array.from(g.children) as HTMLElement[];
    return a && b ? b.offsetLeft - a.offsetLeft : g.clientWidth;
  };

  useEffect(() => {
    const g = document.getElementById(trackId);
    if (!g) return;
    let raf = 0;
    const marca = () => {
      raf = 0;
      const chegou = g.scrollLeft + g.clientWidth >= g.scrollWidth - 4;
      setAtual(chegou ? g.children.length - 1 : Math.round(g.scrollLeft / passo(g)));
      setInicio(g.scrollLeft < 4);
      setFim(chegou);
    };
    const agenda = () => {
      if (!raf) raf = requestAnimationFrame(marca);
    };
    g.addEventListener("scroll", agenda, { passive: true });
    window.addEventListener("resize", agenda, { passive: true });
    marca();
    return () => {
      g.removeEventListener("scroll", agenda);
      window.removeEventListener("resize", agenda);
      cancelAnimationFrame(raf);
    };
  }, [trackId]);

  const vai = (i: number) => {
    const g = trilho();
    if (!g) return;
    const menos = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    g.scrollTo({ left: Math.max(0, i) * passo(g), behavior: menos ? "auto" : "smooth" });
  };

  return (
    <div className="wrap galeria__controles">
      <div className="pontos" role="group" aria-label="Ir para o projeto">
        {labels.map((l, i) => (
          <button key={l} type="button" aria-label={`Projeto ${i + 1}: ${l}`} aria-current={i === atual} onClick={() => vai(i)} />
        ))}
      </div>
      <button className="circulo vidro" type="button" aria-label="Projeto anterior" disabled={inicio} onClick={() => vai(atual - 1)}>
        <Chevron left />
      </button>
      <button className="circulo vidro" type="button" aria-label="Próximo projeto" disabled={fim} onClick={() => vai(atual + 1)}>
        <Chevron />
      </button>
    </div>
  );
}
