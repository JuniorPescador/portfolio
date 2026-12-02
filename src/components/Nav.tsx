import type { Site } from "@/content/site";
import { whatsappChatUrl } from "@/lib/seo";

export function Nav({ site }: { site: Site }) {
  return (
    <header className="nav vidro">
      <a className="nav__nome" href="#topo">
        {site.name}
      </a>
      <nav className="nav__links" aria-label={site.ui.sections}>
        {site.nav.links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="botao botao--peq" href={whatsappChatUrl(site)}>
        {site.nav.cta}
      </a>
    </header>
  );
}
