import Image from "next/image";
import avatar from "@/images/art/avatar.webp";
import { site } from "@/content/site";
import { Tick } from "./icons";
import { External } from "./ui";

export function Header() {
  return (
    <header className="top">
      <nav className="bar navin" aria-label="Main">
        <a href="#top" className="bar-me" aria-label="Jeremy Kenneth, back to top">
          <Image src={avatar} alt="" width={46} height={46} loading="eager" />
          <span className="wide">
            Jeremy
            <Tick size={20} />
          </span>
        </a>
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#testimonials" className="wide">
          Testimonials
        </a>
        <a href="#certificates" className="wide">
          Certificates
        </a>
        <External href={site.whatsapp} className="dark bar-cta">
          Get in touch
        </External>
      </nav>
    </header>
  );
}
