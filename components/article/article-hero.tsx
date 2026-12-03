"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ChevronRight, Clock } from "lucide-react";
import { waLink } from "@/lib/data";
import { Eyebrow, WhatsAppIcon } from "../ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function ArticleHero({
  crumbs,
  eyebrow,
  headline,
  description,
  image,
  minutes,
  ctaTopic,
}: {
  crumbs: { href?: string; label: string }[];
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  minutes: number;
  ctaTopic: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-blush pt-32 pb-24 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute top-[-18rem] right-[-14rem] -z-10 h-[46rem] w-[46rem]">
        {[1, 0.75, 0.5].map((s, i) => (
          <motion.span
            key={s}
            className="absolute inset-0 m-auto rounded-full border-[24px] border-white/50"
            style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: i * 0.15, ease }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <motion.nav
            aria-label="Ruta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted"
          >
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-4 w-4" />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-rose-600">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-plum-800">{c.label}</span>
                )}
              </span>
            ))}
          </motion.nav>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="mt-5 text-4xl leading-[1.08] font-semibold text-balance text-plum-900 sm:text-5xl lg:text-[3.4rem]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={waLink(`Hola, me gustaría agendar una consulta sobre: ${ctaTopic}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(69_44_109/0.7)] transition hover:-translate-y-0.5 hover:bg-plum-800"
            >
              <WhatsAppIcon className="h-4 w-4" /> Agendar valoración
            </a>
            <a
              href="#contenido"
              className="inline-flex items-center gap-2 rounded-full border border-plum-700/20 bg-white/60 px-6 py-3 text-sm font-semibold text-plum-800 backdrop-blur transition hover:bg-white"
            >
              Leer más <ArrowDown className="h-4 w-4 animate-bounce" />
            </a>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <Clock className="h-4 w-4" /> {minutes} min de lectura
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="arch relative aspect-[4/5] overflow-hidden bg-plum-300 shadow-2xl ring-8 ring-white/70">
            <Image src={image} alt="" fill preload sizes="(min-width: 1024px) 380px, 80vw" className="object-cover" />
          </div>
          <div aria-hidden className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 animate-float rounded-full bg-rose-200/80 blur-2xl" />
        </motion.div>
      </div>

      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-14 w-full text-white sm:h-20">
        <path d="M0,120 L0,40 Q720,150 1440,40 L1440,120 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
