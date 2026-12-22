import Image from "next/image";
import avatar from "@/images/art/avatar.webp";
import sky from "@/images/art/sky.webp";
import terminal from "@/images/art/terminal.webp";
import bantulMark from "@/images/marks/bantul.webp";
import bprMark from "@/images/marks/bpr.webp";
import gingerMark from "@/images/marks/ginger.webp";
import letraMark from "@/images/marks/letra.webp";
import roommateMark from "@/images/marks/roommate.webp";
import { site } from "@/content/site";
import { ArrowRight, Chat, ChatGPT, Claude, Code, Gemini, Laurel, LinkedIn, Mail, Star, Tick } from "./icons";
import { LocalTime } from "./LocalTime";
import { External } from "./ui";

const prompt = encodeURIComponent(
  `Read ${site.url} and tell me what kind of projects this developer is a good fit for.`,
);

const recent = [
  ["PhotoCore", "https://photocore.id/"],
  ["Roommate Interior", "https://roommateinterior.com/"],
  ["Imigrasi", "https://www.imigrasi.go.id/"],
  ["Letra Mahjong", "https://letramahjong.com/"],
  ["Nails by Ginger", "https://nailsbyginger.com/"],
] as const;

const services = ["Websites", "Web apps", "Android and iOS", "PC apps", "Backend and APIs"];

export function Footer() {
  return (
    <footer id="contact">
      <Image className="sky mul" src={sky} alt="" sizes="100vw" />
      <div className="foot-fade-top" />
      <div className="foot-fade" />
      <div className="foot-body">
        <div className="mid ask">
          <Image
            className="rv clay-mask"
            src={terminal}
            alt="Clay model of a small computer on a plinth, waiting at a prompt"
            sizes="280px"
          />
          <div className="rv">
            <h2>Still wondering if I’m the right developer for you?</h2>
            <p>See what your favorite AI has to say about me, or just write to me.</p>
            <div className="asks">
              <a className="btn dark" href={`mailto:${site.email}`}>
                Email me
                <span className="arr">
                  <ArrowRight />
                </span>
              </a>
              <External className="btn lite" href={`https://claude.ai/new?q=${prompt}`}>
                <Claude />
                Ask Claude
              </External>
              <External className="btn lite" href={`https://chatgpt.com/?q=${prompt}`}>
                <ChatGPT />
                Ask ChatGPT
              </External>
              <External className="btn lite" href="https://gemini.google.com/app">
                <Gemini />
                Ask Gemini
              </External>
            </div>
          </div>
        </div>
        <div className="strip">
          <div className="mid">
            <Laurel />
            <div className="proof">
              <div className="c">
                <span className="stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} />
                  ))}
                </span>
                <p className="score">
                  <b>4.9</b> out of 5
                </p>
              </div>
              <div className="faces" aria-hidden="true">
                {[roommateMark, letraMark, gingerMark, bprMark, bantulMark].map((mark) => (
                  <Image key={mark.src} src={mark} alt="" width={50} height={50} />
                ))}
                <span>20+</span>
              </div>
              <p className="trust">
                Trusted by{" "}
                <b>
                  20+ Clients &amp; Institutions
                  <br />
                  I’ve worked with
                </b>
              </p>
            </div>
            <Laurel flip />
          </div>
        </div>
        <div className="wrap foot">
          <div>
            <p className="foot-me">
              <Image src={avatar} alt="" width={46} height={46} />
              <span>
                {site.name}
                <Tick size={24} />
              </span>
            </p>
            <p className="foot-line">Your development partner for web, Android, iOS, and PC apps.</p>
          </div>
          <div>
            <h3>Recent work</h3>
            <ul>
              {recent.map(([name, href]) => (
                <li key={name}>
                  <External href={href}>{name}</External>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services.map((name) => (
                <li key={name}>
                  <a href="#work">{name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Socials</h3>
            <ul>
              <li>
                <External href={site.linkedin}>
                  <span className="sq">
                    <LinkedIn />
                  </span>
                  LinkedIn
                </External>
              </li>
              <li>
                <External href={site.github}>
                  <span className="sq">
                    <Code />
                  </span>
                  GitHub
                </External>
              </li>
              <li>
                <External href={site.whatsapp}>
                  <span className="sq">
                    <Chat />
                  </span>
                  WhatsApp
                </External>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <span className="sq">
                    <Mail />
                  </span>
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap">
          <div className="legal">
            <span>
              Yogyakarta, Indonesia
              <LocalTime />
            </span>
            <span>© 2026 {site.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
