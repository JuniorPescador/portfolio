"use client";

import { useEffect, useRef } from "react";

/**
 * A muted product loop for a project card. It is born as its poster: the video file is only
 * attached and played while the card is on screen, and never for prefers-reduced-motion.
 */
export function LoopVideo({ src, poster, width, height, label }: { src: string; poster: string; width: number; height: number; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !("IntersectionObserver" in window)) return;
    const reduz = matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([e]) => {
        if (reduz.matches) return;
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.setAttribute("src", src);
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    const muda = () => {
      if (reduz.matches) v.pause();
    };
    reduz.addEventListener("change", muda);
    return () => {
      io.disconnect();
      reduz.removeEventListener("change", muda);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className="laptop__video"
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
