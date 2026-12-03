"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

/**
 * Recorrido de la paciente: línea de tiempo vertical.
 * La línea se llena conforme se hace scroll y cada paso se activa al pasar por el centro de la pantalla.
 * PENDIENTE: el especialista debe validar los textos, en especial los pasos 5 y 6.
 */
const steps: { title: string; text: string; featured?: boolean }[] = [
  {
    title: "Cuéntanos tu historia",
    text: "Antes de la cita te pedimos tus síntomas, estudios previos y tratamientos. Así la primera consulta se dedica a ti, no a llenar formatos.",
  },
  {
    title: "Consulta especializada",
    text: "Una consulta amplia de endometriosis: historia clínica detallada, exploración cuidadosa y escucha de lo que más te afecta.",
  },
  {
    title: "Mapeo de la enfermedad",
    text: "Ultrasonido especializado con protocolo de mapeo y, cuando se necesita, resonancia magnética. Sabemos dónde está antes de decidir.",
  },
  {
    title: "Decisión en equipo",
    text: "Los casos complejos se revisan entre ginecología, imagen, cirugía intestinal y fertilidad. El plan, médico o quirúrgico, se decide contigo.",
  },
  {
    title: "Cirugía robótica",
    text: "Cuando la cirugía está indicada, el Dr. Guillermo Pérez opera con el sistema Da Vinci: visión 3D ampliada y movimientos finos para tratar la enfermedad buscando cuidar intestino, vejiga, nervios y fertilidad.",
    featured: true,
  },
  {
    title: "Seguimiento a largo plazo",
    text: "La endometriosis es crónica. Te acompañamos con controles periódicos, medición de síntomas a los 6 y 12 meses y ajustes al tratamiento en cada etapa.",
  },
];

function StepRow({ index, children }: { index: number; children: (active: boolean) => ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  // "Visto": ya entró a la mitad superior de la pantalla (se queda marcado). "Activo": está en la franja central.
  const seen = useInView(ref, { margin: "0px 0px -45% 0px", once: true });
  const active = useInView(ref, { margin: "-35% 0px -45% 0px" });

  return (
    <li ref={ref} className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-14 last:pb-0 sm:grid-cols-[3.5rem_1fr] sm:gap-x-8">
      <motion.span
        animate={{
          backgroundColor: seen ? "#452c6d" : "#ffffff",
          color: seen ? "#ffffff" : "#b8a5d6",
          scale: active ? 1.12 : 1,
        }}
        transition={{ duration: 0.4 }}
        className="relative z-10 grid h-12 w-12 place-items-center rounded-full font-display text-lg font-semibold ring-1 ring-plum-100 sm:h-14 sm:w-14 sm:text-xl"
      >
        {index + 1}
      </motion.span>
      <motion.div animate={{ opacity: seen ? 1 : 0.45, x: seen ? 0 : 12 }} transition={{ duration: 0.5 }} className="min-w-0 pt-1.5 sm:pt-2.5">
        {children(active)}
      </motion.div>
    </li>
  );
}

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <ol ref={listRef} className="relative">
      {/* Línea del recorrido y su avance */}
      <span aria-hidden className="absolute top-6 bottom-6 left-6 w-px -translate-x-1/2 bg-plum-100 sm:left-7" />
      <motion.span
        aria-hidden
        style={{ scaleY: progress }}
        className="absolute top-6 bottom-6 left-6 w-0.5 origin-top -translate-x-1/2 bg-plum-700 sm:left-7"
      />

      {steps.map((s, i) => (
        <StepRow key={s.title} index={i}>
          {() =>
            s.featured ? (
              <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-34px_rgb(69_44_109/0.55)] ring-1 ring-plum-100">
                <div className="relative aspect-[16/9]">
                  <Image
                    src="/images/specialties/mision_robot.webp"
                    alt="Cirugía robótica con el sistema Da Vinci en quirófano"
                    fill
                    sizes="(min-width: 1024px) 620px, 90vw"
                    className="object-cover object-[50%_32%]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-plum-900 shadow">Cuando está indicada</span>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold text-plum-900 sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-plum-100 pt-5 text-sm">
                    {[
                      { k: "Sistema", v: "Da Vinci" },
                      { k: "Visión", v: "3D ampliada" },
                      { k: "Abordaje", v: "Mínima invasión" },
                    ].map(({ k, v }) => (
                      <div key={k}>
                        <dt className="text-xs tracking-[0.12em] text-muted uppercase">{k}</dt>
                        <dd className="mt-1 font-semibold text-plum-900">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link href="#robotica" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-rose-600 hover:underline">
                    Conoce la cirugía robótica <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-plum-900 sm:text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted">{s.text}</p>
              </>
            )
          }
        </StepRow>
      ))}
    </ol>
  );
}
