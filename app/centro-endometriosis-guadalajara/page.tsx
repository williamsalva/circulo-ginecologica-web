import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Microscope, Phone, Route, Stethoscope } from "lucide-react";
import { LeadCTA } from "@/components/lead-cta";
import { Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { Button, Eyebrow, WhatsAppIcon } from "@/components/ui";
import { contact, endoArticles, leadDoctors, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Centro y Clínica de Endometriosis en Guadalajara",
  description:
    "Clínica de endometriosis en Guadalajara: valoración y tratamiento de endometriosis y dolor pélvico complejo con especialistas de Círculo Ginecológica.",
  alternates: { canonical: "/centro-endometriosis-guadalajara" },
};

const pillars = [
  { Icon: Microscope, title: "Diagnóstico preciso", text: "Comprender la enfermedad antes de decidir el tratamiento." },
  { Icon: Stethoscope, title: "Tratamiento personalizado", text: "Cada paciente requiere una estrategia diferente: tratamiento médico, cirugía cuando está indicada o ambos." },
  { Icon: Route, title: "Seguimiento integral", text: "Acompañamos a cada paciente para mantener los resultados y preservar su calidad de vida." },
];

export default function CentroEndometriosisPage() {
  const memo = leadDoctors[1];
  const waEndo = waLink("Hola, me gustaría informarme sobre el Centro de Endometriosis.");

  return (
    <>
      <PageHero eyebrow="Centro de Endometriosis y Dolor Pélvico Complejo" title="Entendemos tu dolor." highlight="Tratamos tu endometriosis." crumb="Centro de Endometriosis">
        Clínica de endometriosis y centro de referencia en Guadalajara, con un equipo multidisciplinario enfocado en el diagnóstico,
        tratamiento y seguimiento integral de casos complejos de endometriosis y dolor pélvico.
      </PageHero>

      {/* Filosofía */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal x={-40} y={0}>
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[2.5rem] rounded-tr-[9rem] shadow-2xl">
              <Parallax offset={36} className="absolute -inset-y-10 inset-x-0">
                <Image src="/images/specialties/centro_endometrio.webp" alt="Centro de Endometriosis" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal>
            <Eyebrow>Nuestra filosofía</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              Cada paciente es <span className="text-gradient">única</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Integramos experiencia médica, tecnología diagnóstica avanzada y cirugía mínimamente invasiva para ofrecer un enfoque
              personalizado en mujeres con endometriosis, infertilidad asociada y enfermedad profunda infiltrante.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Nuestro objetivo es un diagnóstico preciso y un plan de tratamiento integral que aborde tanto los síntomas físicos como
              el bienestar emocional, con atención basada en la evidencia y centrada en la paciente.
            </p>
            <p className="mt-6 rounded-2xl border-l-4 border-rose-400 bg-rose-50 px-5 py-4 font-display text-lg font-medium text-plum-800">
              Todas las mujeres merecen un diagnóstico preciso. No todas las mujeres con endometriosis necesitan cirugía.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pilares */}
      <section className="bg-plum-50/60 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>El abordaje</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold text-plum-900 sm:text-4xl">¿Qué necesita una paciente con endometriosis?</h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map(({ Icon, title, text }, i) => (
              <StaggerItem key={title}>
                <div className="relative h-full overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-plum-100">
                  <span className="absolute -top-4 -right-2 font-display text-8xl font-semibold text-rose-100">{i + 1}</span>
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-plum-700 text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-5 text-xl font-semibold text-plum-900">{title}</h3>
                  <p className="relative mt-2 text-muted">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Artículos */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Guía para pacientes</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              ¿Qué es la endometriosis y el <span className="text-gradient">dolor pélvico</span>?
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {endoArticles.map((a, i) => (
              <StaggerItem
                key={a.slug}
                className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : i === endoArticles.length - 1 ? "lg:col-span-2" : ""}
              >
                <Link
                  href={`/centro-endometriosis-guadalajara/${a.slug}`}
                  className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] text-white"
                >
                  <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 33vw, 90vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum-950/90 via-plum-900/40 to-transparent" />
                  <div className="relative p-7">
                    <h3 className="text-2xl font-semibold">{a.title}</h3>
                    <p className="mt-2 text-sm text-white/80">{a.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rose-200">
                      Leer artículo <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Especialista + ubicación */}
      <section className="bg-blush py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="flex h-full flex-col gap-6 rounded-[2rem] bg-white p-8 sm:flex-row sm:items-center">
              <div className="arch relative aspect-[3/4] w-40 shrink-0 overflow-hidden bg-plum-300">
                <Image src={memo.image} alt={memo.name} fill sizes="160px" className="object-cover object-top" />
              </div>
              <div>
                <Eyebrow>Especialista de la clínica</Eyebrow>
                <h3 className="mt-3 text-2xl font-semibold text-plum-900">{memo.name}</h3>
                <p className="text-sm font-medium text-rose-600">Médico Ginecólogo Obstetra</p>
                <p className="mt-3 text-sm text-muted">
                  Diagnóstico y tratamiento de endometriosis superficial y profunda. Cirugía laparoscópica avanzada y robótica.
                </p>
                <Link href={`/doctor/${memo.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-plum-700 hover:text-rose-600">
                  Ver perfil <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="grid h-full gap-4 rounded-[2rem] bg-plum-900 p-8 text-white sm:grid-cols-3">
              <div>
                <MapPin className="h-6 w-6 text-rose-200" />
                <h3 className="mt-3 font-semibold">Dirección</h3>
                <p className="mt-1 text-sm text-white/70">{contact.address.join(", ")}</p>
              </div>
              <div>
                <Clock className="h-6 w-6 text-rose-200" />
                <h3 className="mt-3 font-semibold">Horario</h3>
                {contact.hours.map((h) => (
                  <p key={h.day} className="mt-1 text-sm text-white/70">
                    {h.day}: {h.time}
                  </p>
                ))}
              </div>
              <div>
                <Phone className="h-6 w-6 text-rose-200" />
                <h3 className="mt-3 font-semibold">Teléfono</h3>
                <a href={contact.phoneHref} className="mt-1 block text-sm text-white/70 hover:text-white">
                  {contact.phone}
                </a>
              </div>
              <div className="flex flex-wrap gap-3 sm:col-span-3">
                <a
                  href={waEndo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" /> ¿Tienes síntomas? Escríbenos
                </a>
                <Button href="/contacto" variant="light">
                  Cómo llegar
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LeadCTA />
    </>
  );
}
