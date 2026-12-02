"use client";

import { useEffect, useRef } from "react";

type Option = { path: string; htmlLang: string; code: string; name: string };

/** Language picker in the nav. A native <details>: it opens without JS; the script only closes it on an outside click or Esc. */
export function LanguageMenu({ label, current, options }: { label: string; current: Option; options: Option[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const fora = (e: PointerEvent) => {
      if (d.open && !d.contains(e.target as Node)) d.open = false;
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !d.open) return;
      d.open = false;
      d.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <details className="idioma" ref={ref}>
      <summary aria-label={`${label}: ${current.name}`}>
        {current.code}
        <svg className="idioma__seta" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ul>
        {options.map((o) => (
          <li key={o.path}>
            <a href={o.path} hrefLang={o.htmlLang} lang={o.htmlLang} aria-current={o.path === current.path ? "page" : undefined}>
              {o.name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
