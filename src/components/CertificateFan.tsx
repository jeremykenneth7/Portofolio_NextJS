"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { certificates } from "@/content/certificates";
import { offsetFrom, wrap } from "@/lib/carousel";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
import { External } from "./ui";

const count = certificates.length;
const DRAG_THRESHOLD = 40;
const DRAG_PER_CARD = 180;

export function CertificateFan() {
  const [position, setPosition] = useState(0);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);
  const current = wrap(position, count);
  const active = certificates[current];

  const grab = (event: PointerEvent) => {
    startX.current = event.clientX;
    dragged.current = false;
  };
  const drop = (event: PointerEvent) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) <= DRAG_THRESHOLD) return;
    dragged.current = true;
    const cards = Math.max(1, Math.round(Math.abs(distance) / DRAG_PER_CARD));
    setPosition((p) => p - Math.sign(distance) * cards);
  };

  return (
    <>
      <div
        className="fan rv"
        onPointerDown={grab}
        onPointerUp={drop}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {certificates.map((item, i) => {
          const offset = offsetFrom(i, current, count);
          const distance = Math.abs(offset);
          const hidden = distance > 3;
          const angle = Math.max(-5, Math.min(5, offset)) * 8.5;
          return (
            <button
              key={item.title}
              type="button"
              className="cert"
              aria-label={item.title}
              tabIndex={hidden ? -1 : 0}
              aria-hidden={hidden}
              onClick={() => {
                // A drag that ends on a card also fires a click; the drag already moved the fan.
                if (dragged.current) dragged.current = false;
                else setPosition((p) => p + offset);
              }}
              style={{
                zIndex: 20 - distance,
                opacity: hidden ? 0 : 1,
                pointerEvents: hidden ? "none" : "auto",
                transform: `translateX(-50%) rotate(calc(var(--spread) * ${angle}deg)) translateY(${distance ? 14 : -10}px) scale(${distance ? 0.86 : 1})`,
              }}
            >
              <Image src={item.image} alt="" sizes="430px" draggable={false} />
            </button>
          );
        })}
      </div>
      <div className="mid cert-nav">
        <button
          type="button"
          className="btn lite rnd"
          aria-label="Previous certificate"
          onClick={() => setPosition((p) => p - 1)}
        >
          <ArrowLeft />
        </button>
        {active && (
          <div className="cert-info" aria-live="polite">
            <h3>{active.title}</h3>
            <p>{active.issuer}</p>
            <External href={active.href}>
              View certificate <ArrowUpRight />
            </External>
          </div>
        )}
        <button
          type="button"
          className="btn lite rnd"
          aria-label="Next certificate"
          onClick={() => setPosition((p) => p + 1)}
        >
          <ArrowRight />
        </button>
      </div>
    </>
  );
}
