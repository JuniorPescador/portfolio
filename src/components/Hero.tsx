import type { Site } from "@/content/site";
import { whatsappChatUrl } from "@/lib/seo";
import { Laptop, Phone } from "./Device";
import { Chevron } from "./Icons";

export function Hero({ site }: { site: Site }) {
  const v = site.hero;
  const { laptop, phone } = site.hero.devices;

  return (
    <section className="hero" aria-labelledby="titulo">
      <div className="wrap">
        <p className="eyebrow anim d1">
          {site.name} · {site.role}
        </p>
        <h1 id="titulo" className="anim d2">
          {v.title[0]} <span className="ti">{v.title[1]}</span>
        </h1>
        <p className="hero__sub anim d3">{v.sub}</p>
        <div className="hero__acao anim d4">
          <a className="botao" href={whatsappChatUrl(site)}>
            {v.cta}
          </a>
          <a className="botao-vidro vidro" href="#projetos">
            {v.secondary}
            <Chevron />
          </a>
        </div>
      </div>

      <div className="palco anim anim--surge d5">
        <div className="luz luz--azul" aria-hidden="true" />
        <div className="luz luz--violeta" aria-hidden="true" />
        <Laptop shot={laptop} sizes="(min-width: 1100px) 860px, 88vw" eager />
        <Phone shot={phone} sizes="(min-width: 1000px) 210px, 28vw" />
        {site.hero.chips.map((c, i) => (
          <p key={c.title} className={`chip chip--${i + 1} vidro`}>
            {c.live && <i className="ponto" aria-hidden="true" />}
            <b>{c.title}</b>
            <span>{c.text}</span>
          </p>
        ))}
      </div>

      <dl className="numeros vidro revela" aria-label={site.ui.numbers}>
        {site.stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd className="ti">
              {s.value}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
