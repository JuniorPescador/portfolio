"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

// Dot + lagging ring. Elements with [data-cursor="label"] grow the ring and show a label.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      const text = el?.dataset.cursor;
      if (label.current) label.current.textContent = text ?? "";
      gsap.to(ring.current, {
        scale: text ? 3.2 : el ? 1.8 : 1,
        backgroundColor: text ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
        duration: 0.4,
        ease: "expo.out",
      });
      gsap.to(dot.current, { scale: el ? 0 : 1, duration: 0.3 });
    };

    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden mix-blend-difference [@media(pointer:fine)]:block" aria-hidden>
      <div ref={dot} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-white" />
      <div ref={ring} className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/70">
        <span ref={label} className="font-mono text-[4px] uppercase tracking-widest text-black" />
      </div>
    </div>
  );
}
