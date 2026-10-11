"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { motion, prefersReducedMotion } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      motion.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      motion.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      motion.scroll = max > 0 ? window.scrollY / max : 0;
    };

    if (prefersReducedMotion()) {
      window.addEventListener("scroll", updateProgress, { passive: true });
      return () => {
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", updateProgress);
      };
    }

    const lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    (window as unknown as { lenis: Lenis }).lenis = lenis;
    if (!motion.ready) lenis.stop();
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      motion.velocity = l.velocity;
      motion.scroll = l.progress || 0;
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
