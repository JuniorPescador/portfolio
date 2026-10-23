import Image from "next/image";
import { site } from "@/content/site";
import { Chevron } from "./Icons";

function Company({ id }: { id: keyof typeof site.companies }) {
  const c: { name: string; url?: string } = site.companies[id];
  return c.url ? (
    <a className="link-texto" href={c.url} target="_blank" rel="noopener">
      {c.name}
    </a>
  ) : (
    <strong>{c.name}</strong>
  );
}

export function About() {
  const foto = site.photo;

  return (
    <section className="secao sobre" id="sobre" aria-labelledby="t-sobre">
      <div className="wrap sobre__grade">
        <figure className="foto revela">
          <Image src={foto.src} width={foto.width} height={foto.height} alt={foto.alt} sizes="(min-width: 900px) 460px, 92vw" />
        </figure>
        <div>
          <h2 className="secao__titulo revela" id="t-sobre">
            {site.sections.about}
          </h2>
          <p className="sobre__bio revela">
            {site.about.map((seg, i) =>
              typeof seg === "string" ? (
                seg
              ) : "strong" in seg ? (
                <strong key={i}>{seg.strong}</strong>
              ) : (
                <Company key={i} id={seg.company} />
              ),
            )}
          </p>
          <div className="ficha vidro revela">
            <p className="ficha__titulo">Ficha técnica</p>
            <dl>
              {site.techSheet.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>{g.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="redes revela">
            {site.socials.map((s) => (
              <a key={s.href} className="link-seta" href={s.href} target="_blank" rel="noopener">
                {s.label}
                <Chevron />
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
