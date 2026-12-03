"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

export type TocItem = { id: string; heading: string; number?: string };

/** Índice lateral con la sección activa resaltada mientras se hace scroll. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Contenido de la página" className="relative">
      <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-rose-600 uppercase">En esta página</p>
      <ul className="relative space-y-0.5 border-l border-plum-100">
        {items.map((i) => {
          const on = i.id === active;
          return (
            <li key={i.id} className="relative">
              {on && (
                <motion.span
                  layoutId="toc-indicator"
                  className="absolute top-0 -left-px h-full w-0.5 rounded-full bg-gradient-to-b from-rose-600 to-plum-500"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <a
                href={`#${i.id}`}
                className={`block py-1.5 pr-2 pl-4 text-[13px] leading-snug transition-colors ${
                  on ? "font-semibold text-plum-800" : "text-muted hover:text-plum-800"
                }`}
              >
                {i.number && <span className="mr-1.5 text-rose-400">{i.number}.</span>}
                {i.heading.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
