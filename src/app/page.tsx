import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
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
      <JsonLd />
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
        <Faq />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
