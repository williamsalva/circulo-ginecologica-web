"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Bot, HeartPulse, Sparkles } from "lucide-react";
import { useRef } from "react";
import { leadDoctors, teamGroups, waLink } from "@/lib/data";
import { RotatingBadge, WordReveal } from "../motion";
import { Button, Eyebrow } from "../ui";

const ease = [0.22, 1, 0.36, 1] as const;
const avatars = teamGroups.flatMap((g) => g.members).filter((m) => m.image).slice(3, 7);
const totalTeam = teamGroups.reduce((n, g) => n + g.members.length, 0);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yRings = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const [center, left, right] = [leadDoctors[1], leadDoctors[0], leadDoctors[2]];

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-blush pt-32 pb-28 sm:pt-36 lg:pb-36">
      {/* Arcos concéntricos animados */}
      <motion.div aria-hidden style={{ y: yRings }} className="pointer-events-none absolute top-[-10%] right-[-25%] -z-10 h-[60rem] w-[60rem] lg:right-[-12%]">
        {[1, 0.8, 0.6, 0.4].map((s, i) => (
          <motion.span
            key={s}
            className="absolute inset-0 m-auto rounded-full border-[28px] border-white/45"
            style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.15 * i }}
          />
        ))}
      </motion.div>
      <div aria-hidden className="absolute top-40 left-[-8rem] -z-10 h-80 w-80 animate-float rounded-full bg-plum-100/80 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow>Corporativo médico · Guadalajara</Eyebrow>
          </motion.div>

          <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-semibold text-plum-900 sm:text-6xl lg:text-[3.5rem] xl:text-[4.1rem]">
            <WordReveal text="Excelencia en" delay={0.1} />{" "}
            <WordReveal text="salud ginecológica" className="text-gradient" delay={0.25} />{" "}
            <WordReveal text="de alta especialidad" delay={0.4} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Creemos en una medicina donde médico y paciente trabajan como un solo equipo para comprender, tratar y resolver la
            enfermedad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button href={waLink()} target="_blank" rel="noopener noreferrer">
              Agendar consulta <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="/especialidades" variant="outline">
              Ver especialidades
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-[0_10px_30px_-18px_rgb(69_44_109/0.5)] backdrop-blur">
              <div className="flex -space-x-3">
                {avatars.map((a) => (
                  <Image key={a.image} src={a.image} alt="" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-white object-cover object-top" />
                ))}
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-rose-600 text-xs font-bold text-white">
                  {totalTeam}+
                </span>
              </div>
              <p className="text-sm leading-tight">
                <span className="block font-semibold text-plum-800">Equipo multidisciplinario</span>
                <span className="text-muted">especialistas certificados</span>
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-[0_10px_30px_-18px_rgb(69_44_109/0.5)] backdrop-blur">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-plum-100 text-plum-700">
                <Bot className="h-5 w-5" />
              </span>
              <p className="text-sm leading-tight">
                <span className="block font-semibold text-plum-800">Cirugía robótica</span>
                <span className="text-muted">y mínima invasión</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Collage de especialistas en arcos */}
        <div className="relative mx-auto h-[30rem] w-full max-w-[34rem] sm:h-[36rem]">
          <motion.div style={{ y: yBack }} className="absolute top-14 left-0 w-[34%]">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.35 }}
              className="arch relative aspect-[3/4.4] overflow-hidden bg-plum-300 shadow-xl"
            >
              <Image src={left.image} alt={left.name} fill sizes="200px" className="object-cover object-top" />
            </motion.div>
          </motion.div>

          <motion.div style={{ y: yFront }} className="absolute top-0 left-1/2 w-[44%] -translate-x-1/2">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.2 }}
              className="arch relative aspect-[3/4.6] overflow-hidden bg-plum-300 shadow-2xl ring-8 ring-white/70"
            >
              <Image src={center.image} alt={center.name} fill preload sizes="(min-width: 1024px) 260px, 45vw" className="object-cover object-top" />
            </motion.div>
          </motion.div>

          <motion.div style={{ y: yBack }} className="absolute top-24 right-0 w-[34%]">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.5 }}
              className="arch relative aspect-[3/4.4] overflow-hidden bg-plum-300 shadow-xl"
            >
              <Image src={right.image} alt={right.name} fill sizes="200px" className="object-cover object-top" />
            </motion.div>
          </motion.div>

          {/* Chips flotantes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 1.1 }}
            className="absolute bottom-24 left-[-0.5rem] sm:left-[-2rem]"
          >
            <div className="flex animate-float items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgb(69_44_109/0.55)]">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-100 text-rose-600">
                <HeartPulse className="h-5 w-5" />
              </span>
              <p className="text-sm leading-tight">
                <span className="block font-semibold text-plum-800">Centro de Endometriosis</span>
                <span className="text-xs text-muted">Atención integral</span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 1.25 }}
            className="absolute top-2 right-[-0.5rem] sm:right-[-1.5rem]"
          >
            <div className="flex animate-float-delayed items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-plum-800 shadow-[0_18px_40px_-18px_rgb(69_44_109/0.55)]">
              <Sparkles className="h-4 w-4 text-rose-600" /> Medicina basada en evidencia
            </div>
          </motion.div>

          <motion.a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Agendar cita por WhatsApp"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
            className="absolute right-[6%] bottom-6 sm:bottom-10"
          >
            <RotatingBadge text="Agenda tu cita · Ginecológica" className="h-28 w-28 rounded-full bg-white/90 text-plum-700 shadow-xl backdrop-blur">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-plum-700 text-white transition hover:bg-rose-600">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </RotatingBadge>
          </motion.a>
        </div>
      </div>

      {/* Curva inferior */}
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-16 w-full text-white sm:h-24">
        <path d="M0,120 L0,40 Q720,150 1440,40 L1440,120 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
