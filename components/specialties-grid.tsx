"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { WhatsAppIcon } from "./ui";
import { endoArticles, endometriosisCard, infoSpecialties, specialties, waLink } from "@/lib/data";

// Del Centro de Endometriosis, el sitio actual muestra estos dos artículos también como especialidades.
const endoInGrid = ["endometriosis-dolor-pelvico", "mapeo-endometriosis"];

const groups = ["Todas", "Prevención", "Diagnóstico y tratamiento", "Cirugía", "Etapas de vida"] as const;

export function SpecialtiesGrid() {
  const [active, setActive] = useState<(typeof groups)[number]>("Todas");
  const all: CardData[] = [
    ...specialties.map((s) => ({ title: s.title, text: s.text, image: s.image, group: s.group, href: `/especialidades/${s.slug}` })),
    endometriosisCard,
    ...endoArticles
      .filter((a) => endoInGrid.includes(a.slug))
      .map((a) => ({ title: a.title, text: a.text, image: a.image, group: "Diagnóstico y tratamiento", href: `/centro-endometriosis-guadalajara/${a.slug}` })),
    ...infoSpecialties,
  ];
  const list = active === "Todas" ? all : all.filter((s) => s.group === active);

  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div role="tablist" aria-label="Filtrar especialidades" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <button
              key={g}
              role="tab"
              aria-selected={active === g}
              onClick={() => setActive(g)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active === g ? "text-white" : "text-plum-700 hover:text-rose-600"
              }`}
            >
              {active === g && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-plum-700" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              {active !== g && <span className="absolute inset-0 rounded-full ring-1 ring-plum-100" />}
              <span className="relative">{g}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((s, i) => (
              <Card key={s.title} s={s} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

type CardData = { title: string; text: string; image: string; group: string } & ({ href: string; body?: never } | { href?: never; body: string[] });

function Card({ s, i }: { s: CardData; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex self-start overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-plum-100 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(173_71_138/0.55)]"
    >
      <div className="relative w-2/5 shrink-0 overflow-hidden">
        <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 14vw, 40vw" className="object-cover transition duration-700 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-rose-600 uppercase">{s.group}</span>
        <h3 className="mt-1.5 text-lg leading-snug font-semibold text-plum-900">{s.title}</h3>
        {!s.body ? (
          <>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
            <Link
              href={s.href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-plum-700 transition-colors group-hover:text-rose-600 after:absolute after:inset-0"
            >
              Leer más <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </>
        ) : (
          <>
            <AnimatePresence initial={false} mode="wait">
              {open ? (
                <motion.div key="body" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-2 text-sm leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                  <a
                    href={waLink(`Hola, vengo de la página "Especialidades". Me gustaría agendar una consulta de ${s.title.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-plum-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Agendar consulta
                  </a>
                </motion.div>
              ) : (
                <motion.p key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {s.text}
                </motion.p>
              )}
            </AnimatePresence>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-plum-700 transition-colors hover:text-rose-600"
            >
              {open ? "Leer menos" : "Leer más"}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>
          </>
        )}
      </div>
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-rose-600 to-plum-500 transition-transform duration-500 group-hover:scale-x-100" />
    </motion.article>
  );
}
