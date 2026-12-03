"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { WordReveal } from "./motion";
import { Eyebrow } from "./ui";

export function PageHero({
  eyebrow,
  title,
  highlight,
  children,
  crumb,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  children?: ReactNode;
  crumb: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-blush pt-36 pb-24 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute top-[-20rem] right-[-12rem] -z-10 h-[44rem] w-[44rem]">
        {[1, 0.75, 0.5].map((s, i) => (
          <motion.span
            key={s}
            className="absolute inset-0 m-auto rounded-full border-[24px] border-white/50"
            style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.nav
          aria-label="Ruta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 flex items-center gap-1 text-sm text-muted"
        >
          <Link href="/" className="hover:text-rose-600">
            Inicio
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-plum-800">{crumb}</span>
        </motion.nav>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] font-semibold text-plum-900 sm:text-6xl">
          <WordReveal text={title} /> <WordReveal text={highlight} className="text-gradient" delay={0.2} />
        </h1>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          >
            {children}
          </motion.div>
        )}
      </div>
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-14 w-full text-white sm:h-20">
        <path d="M0,120 L0,40 Q720,150 1440,40 L1440,120 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
