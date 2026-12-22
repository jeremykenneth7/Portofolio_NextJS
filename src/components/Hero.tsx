import Image, { type StaticImageData } from "next/image";
import sky from "@/images/art/sky.webp";
import angkasatour from "@/images/logos/angkasatour.webp";
import bantul from "@/images/logos/bantul.webp";
import bintangnusantara from "@/images/logos/bintangnusantara.webp";
import bintangoli from "@/images/logos/bintangoli.webp";
import dynamics from "@/images/logos/dynamics.webp";
import imigrasi from "@/images/logos/imigrasi.webp";
import jmc from "@/images/logos/jmc.webp";
import kspartha from "@/images/logos/kspartha.webp";
import tokoemas from "@/images/logos/tokoemas.webp";
import dynamicsMark from "@/images/marks/dynamics.webp";
import gingerMark from "@/images/marks/ginger.webp";
import letraMark from "@/images/marks/letra.webp";
import roommateMark from "@/images/marks/roommate.webp";
import { CoreWorksMark } from "./icons";
import { ProjectCarousel } from "./ProjectCarousel";
import { ChatButton, LoadWords } from "./ui";

const logos: { name: string; image?: StaticImageData; height?: number }[] = [
  { name: "Direktorat Jenderal Imigrasi", image: imigrasi, height: 46 },
  { name: "Pemerintah Kabupaten Bantul", image: bantul, height: 32 },
  { name: "JMC Indonesia", image: jmc, height: 38 },
  { name: "CoreWorks Studio" },
  { name: "Angkasa Tour and Travel", image: angkasatour, height: 24 },
  { name: "Dynamics Home Decor and Interior", image: dynamics, height: 34 },
  { name: "Bintang Nusantara", image: bintangnusantara, height: 38 },
  { name: "Bintang Oli", image: bintangoli, height: 42 },
  { name: "Koperasi Artha Parama Berkembang", image: kspartha, height: 34 },
  { name: "Toko Emas Kembang", image: tokoemas, height: 36 },
];

const after = (seconds: number) => ({ animationDelay: `${seconds}s` });

/** Rendered twice for the endless loop; the second copy is hidden from assistive tech. */
function LogoRow({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined}>
      {logos.map(({ name, image, height = 0 }) => (
        <li key={name}>
          {image ? (
            <Image
              src={image}
              alt={copy ? "" : name}
              width={Math.round((image.width / image.height) * height)}
              height={height}
            />
          ) : (
            <span className="cw">
              <CoreWorksMark />
              {name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section className="hero c">
      <Image className="sky" src={sky} alt="" sizes="100vw" preload />
      <div className="hero-fade" />
      <div className="wrap hero-body">
        <p className="in shipped">
          <span>
            {[roommateMark, letraMark, gingerMark, dynamicsMark].map((mark) => (
              <Image key={mark.src} src={mark} alt="" width={34} height={34} loading="eager" />
            ))}
          </span>
          50+ projects shipped
        </p>
        <h1>
          <LoadWords text="A developer who builds" offset={0} muted />{" "}
          <LoadWords text="software people rely on" offset={4} /> <LoadWords text="every day." offset={8} />
        </h1>
        <p className="in lead hero-lead" style={after(0.5)}>
          Your development partner for web, Android, iOS, and PC apps.
        </p>
        <div className="in hero-cta" style={after(0.62)}>
          <ChatButton>Get in touch</ChatButton>
        </div>
        <p className="in trusted" style={after(0.74)}>
          Trusted by teams &amp; institutions in Indonesia and Australia
        </p>
        <div className="in mq" style={after(0.82)}>
          <div>
            <LogoRow />
            <LogoRow copy />
          </div>
        </div>
        <div className="stagein">
          <ProjectCarousel />
        </div>
      </div>
    </section>
  );
}
