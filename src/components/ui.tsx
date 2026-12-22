import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import { ArrowRight } from "./icons";

export function External({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function ChatButton({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <External href={site.whatsapp} className={light ? "btn lite" : "btn dark"}>
      {children}
      <span className="arr">
        <ArrowRight />
      </span>
    </External>
  );
}

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds.toFixed(3)}s` });

/** Headline line whose words blur in one after another on load. */
export function LoadWords({ text, offset, muted = false }: { text: string; offset: number; muted?: boolean }) {
  return (
    <span className={muted ? "line g" : "line"}>
      {text.split(" ").map((word, i, all) => (
        <span key={i} className="w" style={delay(0.08 + (offset + i) * 0.055)}>
          {i < all.length - 1 ? `${word} ` : word}
        </span>
      ))}
    </span>
  );
}

/** Section heading whose words rise in as the heading scrolls into view. */
export function ScrollHeading({
  id,
  text,
  muted,
  className,
}: {
  id: string;
  text: string;
  muted?: string;
  className?: string;
}) {
  const lead = text.split(" ");
  const word = (value: string, i: number) => (
    <span key={i}>
      <span className="hw" style={{ "--i": i } as CSSProperties}>
        {value}
      </span>{" "}
    </span>
  );
  return (
    <h2 id={id} className={className}>
      {lead.map(word)}
      {muted && <span className="g">{muted.split(" ").map((w, i) => word(w, i + lead.length))}</span>}
    </h2>
  );
}
