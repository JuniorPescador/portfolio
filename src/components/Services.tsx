import type { Site } from "@/content/site";
import { ServiceIcon } from "./Icons";

export function Services({ site }: { site: Site }) {
  return (
    <section className="secao servicos" id="servicos" aria-labelledby="t-servicos">
      <div className="luz luz--azul" aria-hidden="true" />
      <div className="luz luz--violeta" aria-hidden="true" />
      <div className="wrap">
        <h2 className="secao__titulo revela" id="t-servicos">
          {site.sections.services}
        </h2>
        <p className="secao__intro revela">{site.sections.servicesIntro}</p>
        <div className="bento">
          {site.services.map((s, i) => (
            <article key={s.id} className={`tile vidro t${i + 1} revela`}>
              <ServiceIcon id={s.id} />
              {s.phrase ? <p className="tile__frase ti">{s.phrase}</p> : <p className="tile__num">{s.id}</p>}
              <h3>{s.title}</h3>
              <p>{s.detail ?? s.desc}</p>
              <p className="tile__tags">{s.tags.join(" · ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
