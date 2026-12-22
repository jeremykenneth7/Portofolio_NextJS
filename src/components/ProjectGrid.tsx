"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { projects } from "@/content/projects";
import { Plus } from "./icons";
import { External } from "./ui";

const INITIAL = 12;

const followLight = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${Math.round(event.clientX - box.left)}px`);
  event.currentTarget.style.setProperty("--my", `${Math.round(event.clientY - box.top)}px`);
};

export function ProjectGrid() {
  const [all, setAll] = useState(false);

  return (
    <>
      <div className="works" id="project-list">
        {projects.map((project, i) => (
          // Every project stays in the HTML so search engines can read the full list.
          <article
            key={project.title}
            className="work rv lamp"
            hidden={!all && i >= INITIAL}
            onPointerMove={followLight}
          >
            <div className="shot">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                sizes="(max-width: 639px) 90vw, (max-width: 900px) 45vw, 340px"
                style={project.position ? { objectPosition: project.position } : undefined}
              />
            </div>
            <div className="work-body">
              <h3>{project.title}</h3>
              <div>
                <p>{project.tags}</p>
                {project.href && (
                  <External className="pill" href={project.href} label={`Visit site: ${project.title}`}>
                    Visit site
                  </External>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="c more">
        <button
          type="button"
          className="btn dark"
          aria-expanded={all}
          aria-controls="project-list"
          onClick={() => setAll(!all)}
        >
          {all ? "Show fewer" : `See all ${projects.length} projects`}
          <span className="turn" data-open={all}>
            <Plus />
          </span>
        </button>
      </div>
    </>
  );
}
