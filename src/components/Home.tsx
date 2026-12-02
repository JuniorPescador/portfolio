import type { Site } from "@/content/site";
import { About } from "./About";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { JsonLd } from "./JsonLd";
import { Manifesto } from "./Manifesto";
import { Nav } from "./Nav";
import { Process } from "./Process";
import { Projects } from "./Projects";
import { Services } from "./Services";

/** The whole page, in the language of `site`. */
export function Home({ site }: { site: Site }) {
  return (
    <>
      <JsonLd site={site} />
      <Nav site={site} />
      <main id="topo">
        <Hero site={site} />
        <Projects site={site} />
        <Manifesto site={site} />
        <Services site={site} />
        <Process site={site} />
        <About site={site} />
        <Faq site={site} />
        <FinalCta site={site} />
      </main>
      <Footer site={site} />
    </>
  );
}
