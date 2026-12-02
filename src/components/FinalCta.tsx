import type { Site } from "@/content/site";
import { whatsappChatUrl } from "@/lib/seo";

export function FinalCta({ site }: { site: Site }) {
  return (
    <section className="secao final" id="contato" aria-labelledby="t-final">
      <div className="luz luz--azul" aria-hidden="true" />
      <div className="luz luz--violeta" aria-hidden="true" />
      <div className="wrap">
        <div className="final__painel vidro revela">
          <h2 id="t-final">{site.finalCta.title}</h2>
          <p>{site.finalCta.text}</p>
          <div className="final__acao">
            <a className="botao" href={whatsappChatUrl(site)}>
              {site.finalCta.cta}
            </a>
            <p className="final__email">
              {site.finalCta.emailLead} <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
