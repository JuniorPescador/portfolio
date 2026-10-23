import { Fragment } from "react";
import { site } from "@/content/site";
import { ManifestoLight } from "./ManifestoLight";

export function Manifesto() {
  const words = site.manifesto.split(/\s+/);

  return (
    <section className="manifesto" aria-label="Manifesto">
      <div className="wrap">
        <p id="manifesto">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="w">{w}</span>
              {i < words.length - 1 && " "}
            </Fragment>
          ))}
        </p>
      </div>
      <ManifestoLight targetId="manifesto" />
    </section>
  );
}
