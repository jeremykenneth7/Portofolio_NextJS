"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { heroProjects } from "@/content/projects";
import { offsetFrom, prefersReducedMotion, wrap } from "@/lib/carousel";
import { ArrowLeft, ArrowRight } from "./icons";

const count = heroProjects.length;

function placement(offset: number) {
  const distance = Math.abs(offset);
  const side = Math.sign(offset);
  if (!distance) return { transform: "none", opacity: 1, zIndex: 5 };
  const far = distance > 1;
  return {
    transform: `translateX(${side * (far ? 96 : 57)}%) translateZ(${far ? -620 : -330}px) rotateY(${-side * 24}deg)`,
    opacity: far ? 0 : 1,
    zIndex: 5 - distance,
  };
}

export function ProjectCarousel() {
  const [position, setPosition] = useState(0);
  const paused = useRef(false);
  const taken = useRef(false);
  const current = wrap(position, count);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => {
      if (!paused.current && !taken.current && !document.hidden) setPosition((p) => p + 1);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const go = (step: number) => {
    taken.current = true;
    setPosition((p) => p + step);
  };

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--py", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  const release = (event: PointerEvent<HTMLDivElement>) => {
    paused.current = false;
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <div
      className="show"
      role="group"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onPointerEnter={() => {
        paused.current = true;
      }}
      onPointerMove={tilt}
      onPointerLeave={release}
      onFocus={() => {
        paused.current = true;
      }}
      onBlur={() => {
        paused.current = false;
      }}
    >
      <div className="flow">
        {heroProjects.map((project, i) => (
          <div
            key={project.title}
            className="slide"
            style={placement(offsetFrom(i, current, count))}
            aria-hidden={i !== current}
          >
            <Image
              src={project.image}
              alt={`${project.title} website`}
              sizes="(max-width: 900px) 84vw, 780px"
              quality={85}
              loading={i < 2 || i === count - 1 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>
      <div className="show-nav">
        <button type="button" className="btn lite rnd" aria-label="Previous project" onClick={() => go(-1)}>
          <ArrowLeft />
        </button>
        <span className="show-name">
          <span>{heroProjects[current]?.title}</span>
          <span>
            {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </span>
        <button type="button" className="btn lite rnd" aria-label="Next project" onClick={() => go(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
