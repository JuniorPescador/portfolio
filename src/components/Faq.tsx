import type { Site } from "@/content/site";

export function Faq({ site }: { site: Site }) {
  return (
    <section className="secao" aria-labelledby="t-faq">
      <div className="wrap">
        <h2 className="secao__titulo revela" id="t-faq">
          {site.sections.faq}
        </h2>
        <div className="faq__lista">
          {site.faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
