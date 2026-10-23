import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.role} · {site.location}
        </p>
        <nav aria-label="Redes">
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`}>E-mail</a>
        </nav>
      </div>
    </footer>
  );
}
