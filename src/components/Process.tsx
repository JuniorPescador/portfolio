import type { Site } from "@/content/site";

export function Process({ site }: { site: Site }) {
  return (
    <section className="secao processo" id="como" aria-labelledby="t-como">
      <div className="luz luz--prata" aria-hidden="true" />
      <div className="wrap">
        <h2 className="secao__titulo revela" id="t-como">
          {site.sections.process}
        </h2>
        <ol className="passos">
          {site.steps.map((p, i) => (
            <li key={p.title} className="passo vidro revela">
              <span className="passo__n">{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
