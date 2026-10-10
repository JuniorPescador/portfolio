"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { motion, prefersReducedMotion, READY_EVENT } from "@/lib/store";

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // Lenis is created after this effect runs and starts stopped until motion.ready
    window.scrollTo(0, 0);

    const finish = () => {
      motion.ready = true;
      window.dispatchEvent(new Event(READY_EVENT));
      (window as unknown as { lenis?: { start(): void } }).lenis?.start();
      setDone(true);
    };

    if (prefersReducedMotion()) {
      finish();
      setGone(true);
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    tl.to(counter, {
      v: 100,
      duration: 2.2,
      ease: "power3.inOut",
      onUpdate: () => setCount(Math.round(counter.v)),
    })
      .to(".pl-word", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.04 }, "+=0.1")
      .to(".pl-count", { yPercent: -110, duration: 0.7, ease: "expo.in" }, "<")
      .add(finish, "-=0.2")
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "-=0.25");

    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
      style={{ clipPath: "inset(0 0 0% 0)", pointerEvents: done ? "none" : "auto" }}
      aria-hidden
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-mute">
        <span className="mask"><span className="pl-word inline-block">{site.name}</span></span>
        <span className="mask"><span className="pl-word inline-block">Portfolio © {new Date().getFullYear()}</span></span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="text-[clamp(1.5rem,4vw,3rem)] leading-none tracking-tight">
          <span className="mask"><span className="pl-word inline-block">Carregando</span></span>
          <span className="mask"><span className="pl-word inline-block font-serif italic text-mute">inteligência</span></span>
        </div>
        <span className="mask">
          <span className="pl-count inline-block font-sans text-[clamp(5rem,18vw,16rem)] font-medium leading-[0.8] tracking-tighter tabular-nums">
            {count}
          </span>
        </span>
      </div>

      <div className="pl-bar absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-violet via-cyan to-pink" style={{ transform: `scaleX(${count / 100})` }} />
    </div>
  );
}
