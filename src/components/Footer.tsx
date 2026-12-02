import { languages, locales } from "@/content/facts";
import type { Site } from "@/content/site";

export function Footer({ site }: { site: Site }) {
  return (
    <footer className="rodape">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.role} · {site.location}
        </p>
        <nav aria-label={site.ui.language}>
          {locales.map((l) => (
            <a
              key={l}
              href={languages[l].path}
              hrefLang={languages[l].htmlLang}
              lang={languages[l].htmlLang}
              aria-current={l === site.locale ? "page" : undefined}
            >
              {languages[l].name}
            </a>
          ))}
        </nav>
        <nav aria-label={site.ui.social}>
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`}>{site.ui.email}</a>
        </nav>
      </div>
    </footer>
  );
}
