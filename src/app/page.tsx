import { About } from "@/components/About";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Manifesto } from "@/components/Manifesto";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { sites } from "@/content/site";

const site = sites.pt;

export default function Home() {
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
