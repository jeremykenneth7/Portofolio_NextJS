"use client";

import { useId, useState, type ReactNode } from "react";
import { Plus } from "./icons";

export type AccordionItem = { id: string; label: ReactNode; aside?: string; body: ReactNode };

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const base = useId();

  return items.map(({ id, label, aside, body }) => {
    const isOpen = open === id;
    const panel = `${base}-${id}`;
    return (
      <div key={id} className="row rv">
        <h3>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panel}
            onClick={() => setOpen(isOpen ? null : id)}
          >
            <span>{label}</span>
            <span className="row-end">
              {aside && <span className="wide">{aside}</span>}
              <span className="turn" data-open={isOpen}>
                <Plus />
              </span>
            </span>
          </button>
        </h3>
        <div id={panel} className="fold" data-open={isOpen}>
          <div>{body}</div>
        </div>
      </div>
    );
  });
}
