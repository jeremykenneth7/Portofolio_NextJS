import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import cloud from "@/images/art/cloud.webp";
import devices from "@/images/art/devices.webp";
import folder from "@/images/art/folder.webp";
import laptop from "@/images/art/laptop.webp";
import layers from "@/images/art/layers.webp";
import portrait from "@/images/art/portrait.webp";
import bantulMark from "@/images/marks/bantul.webp";
import bprMark from "@/images/marks/bpr.webp";
import letraMark from "@/images/marks/letra.webp";
import roommateMark from "@/images/marks/roommate.webp";
import { roles } from "@/content/experience";
import { faqs } from "@/content/faq";
import { Accordion } from "./Accordion";
import { CertificateFan } from "./CertificateFan";
import { Devices, Speech, Table } from "./icons";
import { ProjectGrid } from "./ProjectGrid";
import { Testimonials } from "./Testimonials";
import { ChatButton, ScrollHeading } from "./ui";

const Cloud = () => <Image className="puff mul" src={cloud} alt="" sizes="(max-width: 900px) 150vw, 1000px" />;

function ClayObject({ image, alt }: { image: StaticImageData; alt: string }) {
  return (
    <div className="obj">
      <Cloud />
      <div className="it">
        <Image src={image} alt={alt} sizes="640px" />
      </div>
    </div>
  );
}

function Card({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="box rv">
      <span className="ico">{icon}</span>
      <h3>{title}</h3>
      {children && <p>{children}</p>}
    </div>
  );
}

const Swatch = ({ color, radius }: { color: string; radius: number }) => (
  <span style={{ width: 18, height: 18, borderRadius: radius, background: color }} />
);

export function Why() {
  return (
    <section className="sec why-sec" aria-labelledby="why-t">
      <div className="mid narrow-1">
        <p className="eye c">Why me?</p>
        <ScrollHeading
          id="why-t"
          className="c"
          text="One developer from first sketch to live server,"
          muted="so nothing gets lost along the way."
        />
        <div className="why">
          <Image
            className="rv clay-mask"
            src={layers}
            alt="Three stacked layers: screens, logic, and data"
            sizes="250px"
          />
          <div className="lead rv">
            <p>
              For more than three years I have built software for ministries, city governments, and growing businesses.
            </p>
            <p>
              I plan the data, the backend, and every screen as one system. When something needs to change, you talk to
              the person who wrote it.
            </p>
          </div>
        </div>
        <p className="lead lit c">
          <span>
            My aim is software that feels obvious on the first visit and keeps running long after launch, with{" "}
          </span>
          <span className="hue">care in every layer</span>.
        </p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="pt-88" aria-labelledby="need-t">
      <ClayObject image={devices} alt="Clay models of a desktop monitor, a laptop, and a phone" />
      <div className="mid c">
        <ScrollHeading id="need-t" className="after-obj" text="If you need" />
        <div className="boxes">
          <Card
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 1l7.8 4.5v9L10 19l-7.8-4.5v-9z" fill="#20C94B" />
              </svg>
            }
            title="A website or portal"
          >
            Any frontend, from landing pages to government portals and maps.
          </Card>
          <Card icon={<Swatch color="#EE6C1F" radius={5} />} title="An Android or iOS app">
            Phone apps your customers can use without a manual.
          </Card>
          <Card icon={<Swatch color="#1F6FF0" radius={9} />} title="A PC app or full system">
            Windows software, dashboards, and the backend behind them.
          </Card>
        </div>
        <div className="more">
          <ChatButton>Let’s work together</ChatButton>
        </div>
      </div>
    </section>
  );
}

export function ClientQuotes() {
  return (
    <section id="testimonials" className="sec" aria-labelledby="say-t">
      <div className="mid c">
        <p className="clients">
          <span>
            {[roommateMark, letraMark, bprMark, bantulMark].map((mark) => (
              <Image key={mark.src} src={mark} alt="" width={28} height={28} />
            ))}
          </span>
          Clients I’ve worked with
        </p>
        <ScrollHeading id="say-t" text="What clients say about working with me" />
        <Testimonials />
      </div>
    </section>
  );
}

const stats = [
  { value: 3, label: "Years Experience" },
  { value: 50, label: "Projects Shipped" },
  { value: 20, label: "Clients & Institutions" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-t">
      <div className="obj obj-me">
        <Cloud />
        <div className="me">
          <Image
            src={portrait}
            className="pencil"
            alt="Pencil portrait of Jeremy Kenneth waving, in a graduation gown"
            sizes="(max-width: 900px) 420px, 580px"
          />
        </div>
      </div>
      <div className="mid c narrow-2">
        <p className="eye">About me</p>
        <h2 id="about-t">
          So who is{" "}
          <span className="sel">
            <i />
            Jeremy
            <svg className="cur" width="26" height="28" viewBox="0 0 26 28" aria-hidden="true">
              <path
                d="M4 3l18 9.5-8 2.3-4 7.7z"
                fill="#111113"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          ?
        </h2>
        <p className="lead rv about-1">
          I’m a full-stack developer in Yogyakarta. I build websites, mobile apps, and desktop software for public
          institutions and growing businesses.
        </p>
        <p className="lead rv about-2">
          Right now I build at Lexon Indonesia and run projects at CoreWorks Studio. In 2027 I join the Apple Developer
          Academy in Bali.
        </p>
        <dl className="stats rv">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <span className="cnt">{value}+</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function GoodFit() {
  return (
    <section className="pt-72" aria-labelledby="if-t">
      <ClayObject image={folder} alt="Clay folder holding cards for code, phone apps, and databases" />
      <div className="mid c">
        <ScrollHeading id="if-t" className="after-obj" text="Let’s talk if you" />
        <div className="boxes">
          <Card icon={<Table />} title="Still run the business on spreadsheets and chat" />
          <Card icon={<Devices />} title="Want web, phone, and PC handled in one place" />
          <Card icon={<Speech />} title="Prefer a developer who explains things in plain words" />
        </div>
        <div className="more">
          <ChatButton>Let’s work together</ChatButton>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="sec" aria-labelledby="work-t">
      <div className="wrap">
        <ScrollHeading id="work-t" className="c" text="Want to see my work in action? Take a look." />
        <p className="c rv work-lead">
          Government portals, booking systems, and the software businesses open every morning.
        </p>
        <ProjectGrid />
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="sec" aria-labelledby="exp-t">
      <div className="mid narrow-3">
        <ScrollHeading id="exp-t" className="c list-title" text="Where I’ve worked" />
        <Accordion
          items={roles.map((r) => ({
            id: `${r.company}-${r.period}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            label: (
              <>
                {r.role}
                <span className="row-sub">{r.company}</span>
              </>
            ),
            aside: r.period,
            body: (
              <div className="role">
                {r.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
                <p>
                  {r.period}, {r.place}. {r.tags}
                </p>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="sec c clip" aria-labelledby="cert-t">
      <div className="mid">
        <ScrollHeading id="cert-t" text="Always learning." muted="Pick a card." />
      </div>
      <CertificateFan />
    </section>
  );
}

export function Pitch() {
  return (
    <section className="sec" aria-labelledby="dark-t">
      <div className="wrap">
        <div className="panel grow c">
          <ScrollHeading id="dark-t" text="Good code matters, and so does how it feels" />
          <Image className="lapt" src={laptop} alt="" sizes="(max-width: 900px) 118vw, 880px" />
          <p className="lead">
            If you need a developer who can take an idea from a rough note to something people open every day, let’s
            talk.
          </p>
          <p className="lead">A website, a phone app, PC software, or all three.</p>
          <ChatButton light>Let’s work together</ChatButton>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section className="sec" aria-labelledby="faq-t">
      <div className="mid narrow-3">
        <ScrollHeading id="faq-t" className="c list-title" text="In case you have questions:" />
        <Accordion
          items={faqs.map(({ question, answer }, i) => ({
            id: `faq-${i}`,
            label: question,
            body: <p className="answer">{answer}</p>,
          }))}
        />
      </div>
    </section>
  );
}
