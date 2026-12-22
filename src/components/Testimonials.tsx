"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/content/testimonials";
import { prefersReducedMotion, wrap } from "@/lib/carousel";
import { ArrowLeft, ArrowRight } from "./icons";

const count = testimonials.length;

export function Testimonials() {
  const [position, setPosition] = useState(0);
  const paused = useRef(false);
  const taken = useRef(false);
  const current = wrap(position, count);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => {
      if (!paused.current && !taken.current && !document.hidden) setPosition((p) => p + 1);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const show = (next: number) => {
    taken.current = true;
    setPosition(next);
  };

  return (
    <>
      <div className="says rv">
        <button
          type="button"
          className="btn lite rnd round wide"
          aria-label="Previous testimonial"
          onClick={() => show(position - 1)}
        >
          <ArrowLeft />
        </button>
        <div
          className="quotes"
          onPointerEnter={() => {
            paused.current = true;
          }}
          onPointerLeave={() => {
            paused.current = false;
          }}
        >
          {testimonials.map((item, i) => {
            const depth = wrap(i - current, count);
            return (
              <figure
                key={item.org}
                className="quote"
                aria-hidden={depth > 0}
                style={{
                  zIndex: count - depth,
                  opacity: depth > 2 ? 0 : 1,
                  transform: depth
                    ? `translateY(${depth === 1 ? 14 : 26}px) scale(${depth === 1 ? 0.955 : 0.91})`
                    : "none",
                }}
              >
                <blockquote className="lead">{item.text}</blockquote>
                <figcaption>
                  <Image src={item.mark} alt="" width={50} height={50} />
                  <span>
                    <span className="quote-name">{item.name}</span>
                    <span className="quote-org">
                      {item.role && `${item.role} @ `}
                      <span>{item.org}</span>
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <button
          type="button"
          className="btn lite rnd round wide"
          aria-label="Next testimonial"
          onClick={() => show(position + 1)}
        >
          <ArrowRight />
        </button>
      </div>
      <div className="dots">
        {testimonials.map((item, i) => (
          <button
            key={item.org}
            type="button"
            aria-label={`Testimonial ${i + 1} of ${count}, ${item.org}`}
            aria-current={i === current}
            onClick={() => show(i)}
          >
            <span />
          </button>
        ))}
      </div>
    </>
  );
}
