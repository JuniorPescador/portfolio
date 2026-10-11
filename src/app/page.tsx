import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Nav } from "@/components/Nav";
import { Preloader } from "@/components/Preloader";
import { Services } from "@/components/Services";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Stack } from "@/components/Stack";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <Background />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Manifesto />
        <Services />
        <Work />
        <Stack />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
