import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="topo">
        <Hero />
      </main>
    </>
  );
}
