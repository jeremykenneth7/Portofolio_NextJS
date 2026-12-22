import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import {
  About,
  Certificates,
  ClientQuotes,
  Experience,
  GoodFit,
  Pitch,
  Questions,
  Services,
  Why,
  Work,
} from "@/components/sections";
import { structuredData } from "@/lib/structured-data";

export default function Home() {
  return (
    <div className="jk">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#top">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <Hero />
        <Why />
        <Services />
        <ClientQuotes />
        <About />
        <GoodFit />
        <Work />
        <Experience />
        <Certificates />
        <Pitch />
        <Questions />
      </main>
      <Footer />
    </div>
  );
}
