import { site } from "@/content/site";
import { whatsappChatUrl } from "@/lib/seo";

export function Nav() {
  return (
    <header className="nav vidro">
      <a className="nav__nome" href="#topo">
        {site.name}
      </a>
      <nav className="nav__links" aria-label="Seções">
        {site.nav.links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="botao botao--peq" href={whatsappChatUrl}>
        {site.nav.cta}
      </a>
    </header>
  );
}
