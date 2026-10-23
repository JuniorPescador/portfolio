import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="topo">
        <Hero />
        <Projects />
      </main>
    </>
  );
}
