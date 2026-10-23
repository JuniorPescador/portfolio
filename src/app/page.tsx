import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Manifesto } from "@/components/Manifesto";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="topo">
        <Hero />
        <Projects />
        <Manifesto />
        <Services />
        <Process />
      </main>
    </>
  );
}
