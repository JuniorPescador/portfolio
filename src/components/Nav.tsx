"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useReady } from "@/lib/useReady";

const links = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

function useClock(tz: string) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, [tz]);
  return time;
}

export function scrollToHash(href: string) {
  const lenis = (window as unknown as { lenis?: { scrollTo(t: string, o?: object): void } }).lenis;
  if (lenis) lenis.scrollTo(href, { duration: 1.6 });
  else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const ready = useReady();
  const time = useClock(site.timezone);

  useEffect(() => {
    if (!ready) return;
    gsap.fromTo(ref.current, { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: 0.6 });
  }, [ready]);

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-50 opacity-0">
      <div className="mx-auto flex items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" onClick={(e) => { e.preventDefault(); scrollToHash("#top"); }} className="group flex items-center gap-2 font-medium tracking-tight">
          <span className="relative grid h-7 w-7 place-items-center rounded-full border border-white/20">
            <span className="h-1.5 w-1.5 rounded-full bg-white transition-transform duration-500 group-hover:scale-[2.5]" />
          </span>
          <span>{site.firstName}<span className="text-mute">.{site.lastName.toLowerCase()}</span></span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-line bg-white/[0.03] p-1 backdrop-blur-xl md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { e.preventDefault(); scrollToHash(l.href); }}
              className="group relative overflow-hidden rounded-full px-4 py-1.5 text-sm text-fg/80 transition-colors hover:bg-white/[0.06] hover:text-fg"
            >
              <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{l.label}</span>
              <span className="absolute inset-x-4 top-full block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{l.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-mute">
          <span className="hidden sm:inline">{site.location} · {time}</span>
          {site.available && (
            <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Disponível
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
