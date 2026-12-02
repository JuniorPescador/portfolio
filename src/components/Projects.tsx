import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project, Site } from "@/content/site";
import { Laptop, Phone } from "./Device";
import { GalleryControls } from "./GalleryControls";
import { Chevron } from "./Icons";

function Media({ p }: { p: Project }) {
  const m = p.media;
  switch (m.kind) {
    case "phone":
      return <Phone shot={m} sizes="(min-width: 768px) 300px, 50vw" />;
    case "laptop":
      return <Laptop shot={m} sizes="(min-width: 768px) 640px, 76vw" />;
    case "monitor":
      return (
        <div className="monitor">
          <Image src={m.src} width={m.width} height={m.height} alt={m.alt} sizes="(min-width: 768px) 600px, 72vw" />
        </div>
      );
    case "cover":
      return <Image className="capa" src={m.src} width={m.width} height={m.height} alt={m.alt} sizes="(min-width: 768px) 720px, 86vw" />;
  }
}

export function Projects({ site }: { site: Site }) {
  const projects = site.gallery;

  return (
    <section className="secao destaques" id="projetos" aria-labelledby="t-projetos">
      <div className="wrap">
        <h2 className="secao__titulo revela" id="t-projetos">
          {site.sections.projects}
        </h2>
      </div>
      <div className="galeria" id="galeria" tabIndex={0} aria-label={site.ui.gallery}>
        {projects.map((p) => (
          <article key={p.id} className={p.featured ? "cartao cartao--destaque" : "cartao"} style={{ "--h": p.hue } as CSSProperties}>
            <div className="cartao__luz" aria-hidden="true" />
            <div className="cartao__midia">
              <Media p={p} />
            </div>
            <div className="cartao__texto vidro vidro--denso">
              <p className="cartao__cat">
                {p.featured && <span className="cartao__selo">{site.ui.featured}</span>}
                {p.category} · {p.year}
              </p>
              <h3>{p.title}</h3>
              <p className="cartao__desc">{p.desc}</p>
              <div className="cartao__rodape">
                <p className="cartao__metrica">{p.metric}</p>
                {p.url && (
                  <a className="link-seta" href={p.url} target="_blank" rel="noopener">
                    {p.linkLabel}
                    <Chevron />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <GalleryControls trackId="galeria" labels={projects.map((p) => p.title)} words={site.ui} />
    </section>
  );
}
