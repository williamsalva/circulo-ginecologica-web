import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenCheck,
  Bot,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  Crosshair,
  HeartPulse,
  LineChart,
  Microscope,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { ClinicAbout, ClinicContact, ClinicInsurance, ClinicServices } from "@/components/endo/institutional";
import { Journey } from "@/components/endo/journey";
import { SymptomGuide } from "@/components/endo/symptom-guide";
import { Parallax, Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { Button, Eyebrow, WhatsAppIcon } from "@/components/ui";
import { ClinicCTA } from "@/components/endo/clinic-cta";
import { CLINIC_REF, clinicArticles, clinicRoutes, clinicWhatsApp, coreTeam } from "@/lib/clinic";
import { contact, teamGroups, waLink, type Doctor } from "@/lib/data";
import { CLINIC_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Clínica de Endometriosis en Guadalajara | Cirugía robótica Da Vinci" },
  description:
    "Clínica especializada en endometriosis en Guadalajara: mapeo por ultrasonido, comité multidisciplinario y cirugía robótica Da Vinci para endometriosis profunda y seguimiento integral. Atención con seguros de gastos médicos.",
  alternates: { canonical: "/" },
};

/* ------------------------------------------------------------------ */
/* Contenido                                                           */
/* ------------------------------------------------------------------ */


const supportNames: Record<string, string> = {
  "Dra. Sandra Ivonne Zaragoza": "Imagen y mapeo",
  "Dr. Juan Daniel Flores Carlos": "Cirugía intestinal",
  "Dr. Óscar Álvarez López": "Cirugía general y digestiva",
  "Dra. Ana Claudia Rivera Camarillo": "Fertilidad",
  "Brenda Rubi Becerra Alonso": "Psicología",
  "Dra. Berenice Hernández Aguirre": "Anestesiología",
};
const allMembers = teamGroups.flatMap((g) => g.members);
const supportTeam = Object.entries(supportNames)
  .map(([name, area]) => ({ member: allMembers.find((m) => m.name === name), area }))
  .filter((x): x is { member: Doctor; area: string } => Boolean(x.member));

const roboticPoints = [
  { Icon: Crosshair, title: "Visión y precisión", text: "Visión 3D ampliada e instrumentos articulados que facilitan la disección de las lesiones." },
  { Icon: ShieldCheck, title: "Cuidar lo que importa", text: "Disección fina cerca de intestino, vejiga, uréteres y nervios pélvicos, buscando preservar su función." },
  { Icon: HeartPulse, title: "Pensar en la fertilidad", text: "Se busca conservar útero y ovarios siempre que es posible, en coordinación con el equipo de fertilidad." },
];

/**
 * Prácticas inspiradas en los criterios de centros acreditados en Europa
 * (SEF/EEL en Alemania, BSGE en Reino Unido) y en la guía ESHRE 2022.
 * NOTA: no es una certificación. Validar con la clínica que cada punto se cumple tal cual.
 */
const standards = [
  { Icon: BookOpenCheck, title: "Guía ESHRE de endometriosis", text: "Diagnóstico y tratamiento basados en las recomendaciones de la Sociedad Europea de Reproducción Humana y Embriología." },
  { Icon: ScanLine, title: "Mapeo antes de operar", text: "Ninguna cirugía sin conocer la extensión de la enfermedad por imagen especializada." },
  { Icon: Users, title: "Comité multidisciplinario", text: "Ginecología, radiología, cirugía intestinal, fertilidad y psicología revisan los casos complejos." },
  { Icon: Microscope, title: "Clasificación estandarizada", text: "Describimos la enfermedad con clasificaciones internacionales para planear y comparar resultados." },
  { Icon: LineChart, title: "Seguimiento de resultados", text: "Medimos síntomas y calidad de vida antes y después del tratamiento, a los 6 y 12 meses." },
  { Icon: CalendarCheck, title: "Plan compartido", text: "Cada decisión se explica y se toma junto con la paciente, según sus síntomas y su deseo de embarazo." },
];

const faqs = [
  {
    q: "¿Aceptan seguros de gastos médicos?",
    a: "Sí. Atendemos a pacientes con seguro de gastos médicos mayores y te ayudamos con el trámite ante tu aseguradora. La cobertura depende de las condiciones de tu póliza; escríbenos con el nombre de tu aseguradora y revisamos tu caso.",
  },
  {
    q: "¿Toda paciente con endometriosis necesita cirugía?",
    a: "No. Muchas pacientes se controlan con tratamiento médico. La cirugía se plantea cuando hay dolor que no responde, afectación de órganos como intestino o vías urinarias, quistes que lo justifican o en ciertos casos de infertilidad.",
  },
  {
    q: "¿Por qué es importante un centro especializado?",
    a: "La endometriosis profunda puede afectar intestino, vejiga, uréteres y nervios. Un equipo con experiencia, un buen mapeo previo y cirujanos de distintas áreas permiten planear el tratamiento completo desde el inicio.",
  },
  {
    q: "¿Qué ventajas tiene la cirugía robótica en endometriosis?",
    a: "Ofrece visión tridimensional ampliada e instrumentos articulados que facilitan la disección en espacios reducidos de la pelvis. No sustituye la experiencia del cirujano: la potencia. En cada caso valoramos si conviene la vía robótica o la laparoscópica.",
  },
  {
    q: "¿Podré embarazarme después del tratamiento?",
    a: "Depende de tu edad, tu reserva ovárica y la extensión de la enfermedad. Si buscas embarazo, el plan se diseña desde el inicio con nuestro equipo de fertilidad, priorizando preservar útero y ovarios.",
  },
  {
    q: "¿Cómo es la recuperación?",
    a: "Depende del tipo y la complejidad de la cirugía. En la valoración prequirúrgica te explicamos la estancia, los cuidados y el tiempo estimado para retomar tus actividades.",
  },
  {
    q: "¿Cuándo debo acudir a urgencias?",
    a: "Si tienes dolor súbito y muy intenso, sangrado muy abundante, fiebre con dolor pélvico o dolor con posible embarazo, acude a urgencias o llama al 911. No esperes a una cita ni a una respuesta por WhatsApp.",
  },
  {
    q: "¿Qué debo traer a mi primera consulta?",
    a: "Ultrasonidos, resonancias, reportes de cirugías previas, resultados de patología y la lista de medicamentos que has usado. Si no tienes estudios, no te preocupes: los indicamos según tu caso.",
  },
];

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function CentroEndometriosisPage() {
  const waReferral = waLink("Hola, soy médico y me gustaría referir a una paciente a la Clínica de Endometriosis.\n(ref: web-referencia-medica)");
  const waEndo = clinicWhatsApp;
  const memo = coreTeam[0].doctor;
  const lead = coreTeam.find((c) => c.lead)!;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "Clínica de Endometriosis · Círculo Ginecológica",
    medicalSpecialty: "Gynecologic",
    url: CLINIC_URL,
    telephone: contact.phoneHref.replace("tel:", ""),
    address: { "@type": "PostalAddress", streetAddress: contact.address[0], addressLocality: "Guadalajara", addressRegion: "Jalisco", postalCode: "44610", addressCountry: "MX" },
    employee: coreTeam.map(({ doctor }) => ({ "@type": "Physician", name: doctor.name, url: `${CLINIC_URL}${clinicRoutes.doctor(doctor.slug!)}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden bg-blush pt-32 pb-24 sm:pt-36 lg:pb-28">
        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 -z-10 h-[40rem] w-[40rem] rounded-full bg-[#f5d64b]/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            {/* Mensaje y acciones: una acción principal, una secundaria */}
            <div className="min-w-0">
              <Eyebrow>Clínica de Endometriosis · Guadalajara</Eyebrow>
              <h1 className="mt-5 text-4xl leading-[1.04] font-semibold text-plum-900 min-[400px]:text-5xl lg:text-6xl">
                <WordReveal text="Endometriosis tratada" /> <WordReveal text="por especialistas." className="text-gradient" delay={0.2} />
              </h1>
              <Reveal delay={0.4}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  Diagnóstico por mapeo especializado, decisiones en equipo multidisciplinario y cirugía robótica de alta precisión cuando
                  está indicada.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href={waEndo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(69_44_109/0.7)] transition hover:-translate-y-0.5 hover:bg-plum-800"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Agendar valoración
                  </a>
                  {/* Los especialistas del titular: caras + acceso a la sección del equipo */}
                  <Link href="#equipo" className="group flex items-center gap-3">
                    <span className="flex -space-x-3">
                      {coreTeam.map(({ doctor }) => (
                        <span key={doctor.slug} className="relative h-11 w-11 overflow-hidden rounded-full bg-gradient-to-b from-rose-200 to-plum-300 ring-2 ring-white">
                          <Image src={doctor.image} alt="" fill sizes="44px" className="object-cover object-top" />
                        </span>
                      ))}
                    </span>
                    <span className="text-sm leading-tight">
                      <span className="block font-semibold text-plum-900">3 especialistas</span>
                      <span className="inline-flex items-center gap-1 text-muted group-hover:text-rose-600">
                        Conoce al equipo <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </Link>
                </div>

                <a
                  href="#guia-sintomas"
                  className="group mt-8 flex max-w-xl items-center gap-4 rounded-3xl bg-white/85 p-4 pr-5 shadow-[0_20px_45px_-25px_rgb(173_71_138/0.6)] ring-1 ring-rose-200 backdrop-blur transition hover:-translate-y-0.5 hover:ring-rose-400"
                >
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose-600 to-plum-700 text-white">
                    <ClipboardList className="h-6 w-6" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-[#f5d64b]" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#f5d64b]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-plum-900">¿No sabes si necesitas una valoración?</span>
                    <span className="block text-sm text-muted">Haz la guía de síntomas: 6 preguntas, 2 minutos, privada.</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 rotate-90 text-rose-600 transition-transform group-hover:translate-y-0.5" />
                </a>
              </Reveal>
            </div>

            {/* Ilustración a lápiz (mismo estilo que los artículos): útero y ovario con focos de endometriosis */}
            <Reveal delay={0.2} y={40} scale={0.96}>
              <figure className="relative mx-auto max-w-xl">
                <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2">
                  {[1, 0.76, 0.52].map((k) => (
                    <span key={k} className="absolute inset-0 m-auto rounded-full border-[26px] border-white/45" style={{ width: `${k * 100}%`, height: `${k * 100}%` }} />
                  ))}
                </div>
                <div className="relative aspect-[6/5] animate-float">
                  {/* Recorte de la ilustración: se funde con el fondo y se desvanece en los bordes */}
                  <div className="absolute inset-0 overflow-hidden mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_52%,transparent_74%)]">
                    <div className="absolute top-[-26.7%] left-[-11.1%] h-[187%] w-[124.7%]">
                      <Image
                        src="/images/endometriosis/mapeo.webp"
                        alt="Ilustración a lápiz del útero y el ovario con focos de endometriosis"
                        fill
                        preload
                        sizes="(min-width: 1024px) 720px, 120vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  {/* Focos de endometriosis: pulso en amarillo (color del listón) */}
                  {[
                    { x: "26.1%", y: "43.7%", size: "h-20 w-20", label: "Endometrioma", side: "right-full mr-1" },
                    { x: "66.7%", y: "57.3%", size: "h-16 w-16", label: "Foco profundo", side: "left-full ml-1" },
                  ].map((f) => (
                    <div key={f.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: f.x, top: f.y }}>
                      <span className={`relative grid place-items-center ${f.size}`}>
                        <span className="absolute inset-0 animate-ping rounded-full bg-[#f5d64b]/50 [animation-duration:2.6s]" />
                        <span className="absolute inset-1 rounded-full ring-2 ring-[#e2b915]" />
                      </span>
                      <span className={`absolute top-1/2 hidden -translate-y-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold whitespace-nowrap text-plum-800 shadow-md sm:block ${f.side}`}>
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
                <figcaption className="-mt-2 flex items-center justify-center gap-2 text-xs font-medium text-muted">
                  <span className="h-2.5 w-2.5 rounded-full ring-2 ring-[#e2b915]" />
                  Así buscamos la enfermedad: mapeo de endometriosis por ultrasonido
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Franja de confianza: un solo bloque que cierra el hero */}
          <Reveal delay={0.5} className="mt-12 lg:mt-14">
            <ul className="grid divide-plum-100 rounded-3xl bg-white/90 shadow-[0_24px_50px_-32px_rgb(69_44_109/0.5)] ring-1 ring-plum-100 backdrop-blur max-lg:divide-y sm:grid-cols-2 sm:max-lg:[&>li:nth-child(odd)]:border-r lg:grid-cols-4 lg:divide-x">
              <li className="flex items-center gap-3 border-plum-100 p-4 sm:p-5">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                  <Image src="/images/endometriosis/dolor-pelvico.webp" alt="" fill sizes="44px" className="object-cover object-[50%_30%]" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-semibold text-plum-900">1 de cada 10 mujeres</span>
                  <span className="block text-xs text-muted">vive con endometriosis · ANMM, 2024</span>
                </span>
              </li>
              {[
                { Icon: ScanLine, k: "Mapeo especializado", v: "Ultrasonido y resonancia" },
                { Icon: Users, k: "Comité médico", v: "Equipo multidisciplinario" },
                { Icon: Bot, k: "Cirugía robótica", v: "Sistema Da Vinci" },
              ].map(({ Icon, k, v }) => (
                <li key={k} className="flex items-center gap-3 border-plum-100 p-4 sm:p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="block font-semibold text-plum-900">{k}</span>
                    <span className="block text-xs text-muted">{v}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-12 w-full text-white sm:h-20">
          <path d="M0,120 L0,40 Q720,150 1440,40 L1440,120 Z" fill="currentColor" />
        </svg>
      </section>

      {/* ---------- Por qué un centro especializado ---------- */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal x={-40} y={0}>
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[2.5rem] rounded-tr-[9rem] shadow-2xl">
              <Parallax offset={36} className="absolute -inset-y-10 inset-x-0">
                <Image src="/images/specialties/centro_endometrio.webp" alt="Clínica de Endometriosis" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal>
            <Eyebrow>Por qué una clínica especializada</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              El dolor menstrual que te incapacita <span className="text-gradient">no es normal</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              La endometriosis suele tardar años en diagnosticarse. Cuando es profunda puede afectar intestino, vejiga, uréteres y
              nervios pélvicos, y su tratamiento requiere experiencia, buena imagen y un equipo que trabaje en conjunto.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Siguiendo el modelo de los centros de endometriosis de referencia en Europa, reunimos en un solo lugar el diagnóstico, la
              cirugía de alta complejidad, la fertilidad y el acompañamiento emocional.
            </p>
            <p className="mt-6 rounded-2xl border-l-4 border-rose-400 bg-rose-50 px-5 py-4 font-display text-lg font-medium text-plum-800">
              Todas las mujeres merecen un diagnóstico preciso. No todas las mujeres con endometriosis necesitan cirugía.
            </p>
          </Reveal>
        </div>
      </section>

      <ClinicServices />

      {/* ---------- Guía interactiva de síntomas (destacada) ---------- */}
      <section id="guia-sintomas" className="relative isolate overflow-hidden bg-gradient-to-br from-plum-900 via-plum-800 to-rose-700 py-24 text-white sm:py-32">
        <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-[0.1]" preserveAspectRatio="none" viewBox="0 0 800 400">
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M-50 ${60 + i * 22} C 200 ${-40 + i * 30}, 500 ${260 + i * 8}, 850 ${40 + i * 25}`} fill="none" stroke="white" strokeWidth="1" />
          ))}
        </svg>
        <div aria-hidden className="absolute top-1/2 right-[8%] -z-10 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-rose-400/30 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-rose-100 uppercase ring-1 ring-white/20">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f5d64b] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f5d64b]" />
              </span>
              Guía de síntomas · gratuita
            </span>
            <h2 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              ¿Tus síntomas ameritan una <span className="text-rose-200">valoración</span>?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Responde seis preguntas sobre los síntomas más frecuentes de la endometriosis y recibe una orientación al instante, antes
              de agendar.
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-3 text-center">
              {[
                { k: "6", v: "preguntas" },
                { k: "2 min", v: "o menos" },
                { k: "100%", v: "privada" },
              ].map(({ k, v }) => (
                <div key={v} className="rounded-2xl bg-white/10 px-3 py-4 ring-1 ring-white/15 backdrop-blur">
                  <dt className="font-display text-2xl font-semibold text-white">{k}</dt>
                  <dd className="mt-0.5 text-xs text-white/70">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Dolor menstrual", "Dolor en las relaciones", "Síntomas digestivos", "Dolor pélvico crónico", "Fertilidad"].map((t) => (
                <li key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/85">
                  {t}
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-2 text-sm text-white/80">
              {["Orientación educativa, no un diagnóstico", "Tus respuestas no se guardan ni se usan para publicidad", "Tú decides si las compartes con el equipo"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-rose-200" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} scale={0.96}>
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[2.6rem] bg-gradient-to-br from-[#f5d64b]/40 via-rose-300/40 to-white/20 blur-xl" />
              <div className="relative">
                <SymptomGuide />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Médicos principales ---------- */}
      <section id="equipo" className="relative overflow-hidden bg-plum-50/60 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Equipo médico de la clínica</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              Tus especialistas en <span className="text-gradient">endometriosis</span>
            </h2>
            <p className="mt-4 text-lg text-muted">
              Tres ginecólogos con formación en cirugía de mínima invasión que valoran, operan y dan seguimiento a cada paciente.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
            {/* Especialista principal: retrato grande con ficha superpuesta */}
            <Reveal x={-30} y={0}>
              <div className="relative pb-24 sm:pb-16">
                <div aria-hidden className="absolute top-[42%] left-[38%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2">
                  {[1, 0.72].map((k) => (
                    <span key={k} className="absolute inset-0 m-auto rounded-full border-[22px] border-white/70" style={{ width: `${k * 100}%`, height: `${k * 100}%` }} />
                  ))}
                </div>
                <Link href={clinicRoutes.doctor(lead.doctor.slug!)} className="group arch relative block aspect-[4/5] w-[78%] max-w-md overflow-hidden bg-gradient-to-b from-rose-200 to-plum-300 shadow-2xl ring-8 ring-white">
                  <Image src={lead.doctor.image} alt={lead.doctor.name} fill sizes="(min-width: 1024px) 420px, 78vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                </Link>
                <span className="absolute top-10 right-[6%] inline-flex animate-float items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-plum-900 shadow-xl">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-plum-700 text-white">
                    <Bot className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    Cirugía robótica
                    <span className="block text-xs font-medium text-muted">Sistema Da Vinci</span>
                  </span>
                </span>
                <div className="absolute right-0 bottom-0 w-[86%] max-w-md rounded-[2rem] bg-white/95 p-6 shadow-[0_30px_60px_-30px_rgb(69_44_109/0.6)] ring-1 ring-plum-100 backdrop-blur sm:w-[68%] sm:p-7">
                  <p className="text-xs font-semibold tracking-[0.16em] text-rose-600 uppercase">Cirujano principal</p>
                  <h3 className="mt-2 text-2xl font-semibold text-plum-900 sm:text-3xl">{lead.doctor.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{lead.doctor.bio}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href={waLink(`Hola, me gustaría agendar una valoración con ${lead.doctor.name}.\n(ref: ${CLINIC_REF})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-plum-800"
                    >
                      <WhatsAppIcon className="h-4 w-4" /> Agendar
                    </a>
                    <Link href={clinicRoutes.doctor(lead.doctor.slug!)} className="inline-flex items-center gap-1 text-sm font-semibold text-plum-700 hover:text-rose-600">
                      Ver perfil <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Las otras dos especialistas: retrato en arco + texto, sin tarjeta */}
            <Stagger className="divide-y divide-plum-100">
              {coreTeam
                .filter((c) => !c.lead)
                .map(({ doctor, title, focus }) => (
                  <StaggerItem key={doctor.slug} className="group flex items-center gap-6 py-8 first:pt-0 last:pb-0 sm:gap-8">
                    <Link
                      href={clinicRoutes.doctor(doctor.slug!)}
                      className="arch relative block aspect-[3/4] w-28 shrink-0 overflow-hidden bg-gradient-to-b from-rose-200 to-plum-300 shadow-xl ring-4 ring-white transition duration-500 group-hover:-translate-y-1 sm:w-40"
                    >
                      <Image src={doctor.image} alt={doctor.name} fill sizes="160px" className="object-cover object-top" />
                    </Link>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-[0.14em] text-rose-600 uppercase">{title.split(" · ")[1] ?? title}</p>
                      <h3 className="mt-1.5 text-xl font-semibold text-plum-900 sm:text-2xl">{doctor.name}</h3>
                      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                        {focus.map((f) => (
                          <li key={f} className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <Link href={clinicRoutes.doctor(doctor.slug!)} className="inline-flex items-center gap-1 text-sm font-semibold text-plum-700 hover:text-rose-600">
                          Ver perfil <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <a
                          href={waLink(`Hola, me gustaría agendar una valoración con ${doctor.name}.\n(ref: ${CLINIC_REF})`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1da851] hover:underline"
                        >
                          <WhatsAppIcon className="h-4 w-4" /> Agendar
                        </a>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ---------- Recorrido de la paciente ---------- */}
      <section id="recorrido" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Título fijo mientras se recorren los pasos */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Eyebrow>Tu recorrido en la clínica</Eyebrow>
              <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
                De la primera consulta <span className="text-gradient">al seguimiento</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Seis pasos claros para que sepas siempre qué sigue. No todas las pacientes necesitan cirugía; cuando sí, se hace con
                precisión robótica.
              </p>
              <a
                href={waEndo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-plum-800"
              >
                <WhatsAppIcon className="h-4 w-4" /> Empezar con el paso 1
              </a>
            </Reveal>
          </div>
          <Journey />
        </div>
      </section>

      {/* ---------- Cirugía robótica ---------- */}
      <section id="robotica" className="relative overflow-hidden bg-plum-950 py-20 text-white sm:py-28">
        <div aria-hidden className="absolute -top-32 -left-32 h-[30rem] w-[30rem] rounded-full bg-rose-600/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
          <Reveal x={-40} y={0}>
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2.5rem] rounded-bl-[9rem] shadow-2xl ring-1 ring-white/10">
              <Parallax offset={30} className="absolute -inset-y-8 inset-x-0">
                <Image src="/images/specialties/robotica_srv.webp" alt="Sistema quirúrgico Da Vinci" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-rose-200 uppercase">
              <Bot className="h-4 w-4" /> Cirugía robótica en endometriosis
            </span>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Precisión para la <span className="text-rose-200">endometriosis profunda</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              El {memo.name} realiza cirugía robótica con el sistema Da Vinci para casos de endometriosis profunda. La plataforma
              robótica no opera sola: amplía la visión y la destreza del cirujano en una pelvis donde cada milímetro cuenta.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {roboticPoints.map(({ Icon, title, text }) => (
                <div key={title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <Icon className="h-6 w-6 text-rose-200" />
                  <h3 className="mt-3 font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm text-white/65">{text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/60">
              En cada caso valoramos si conviene la vía robótica o la laparoscópica avanzada. La técnica se elige según tu enfermedad, no
              al revés.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={clinicRoutes.article("cirugia-robotica")} variant="light">
                Conoce la cirugía robótica <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Link
                href={clinicRoutes.doctor(memo.slug!)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Perfil del {memo.short}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Equipo multidisciplinario ---------- */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center">
            <Reveal>
              <Eyebrow>Equipo multidisciplinario</Eyebrow>
              <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
                Todo el equipo, <span className="text-gradient">en un solo lugar</span>
              </h2>
              <p className="mt-4 text-lg text-muted">
                La endometriosis no es solo un problema ginecológico. Como en los centros europeos de referencia, los casos complejos se
                resuelven con especialistas de distintas áreas que trabajan juntos.
              </p>
            </Reveal>
            <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {supportTeam.map(({ member, area }) => (
                <StaggerItem key={member.name}>
                  <div className="flex h-full flex-col items-center rounded-3xl bg-plum-50/60 p-5 text-center ring-1 ring-plum-100">
                    <div className="relative h-20 w-20 overflow-hidden rounded-full bg-gradient-to-b from-rose-200 to-plum-300 ring-4 ring-white">
                      {member.image && <Image src={member.image} alt={member.name} fill sizes="80px" className="object-cover object-top" />}
                    </div>
                    <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-rose-600 uppercase">{area}</p>
                    <p className="mt-1 text-sm font-semibold text-plum-900">{member.short}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ---------- Estándares ---------- */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 rounded-[2.5rem] bg-plum-50 p-5 ring-1 ring-plum-100 sm:p-8 lg:grid-cols-[1fr_1.5fr]">
            <Reveal className="flex flex-col justify-between rounded-[2rem] bg-white p-8 sm:p-10">
              <div>
                <Eyebrow>Estándares que seguimos</Eyebrow>
                <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
                  Inspirados en los <span className="text-gradient">centros europeos</span> de endometriosis
                </h2>
              </div>
              <p className="mt-8 text-lg leading-relaxed text-muted">
                Los centros acreditados en Europa comparten las mismas bases: diagnóstico por imagen especializado, decisiones en equipo,
                cirujanos con experiencia y medición de resultados. Esas son también las nuestras.
              </p>
            </Reveal>
            <Stagger className="grid gap-5 sm:grid-cols-2">
              {standards.map(({ title, text }) => (
                <StaggerItem key={title}>
                  <div className="h-full rounded-3xl bg-white p-6">
                    <h3 className="flex items-center gap-2.5 text-lg font-semibold text-plum-900">
                      <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-plum-100">
                        <span className="h-2 w-2 rounded-full bg-plum-500" />
                      </span>
                      {title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <ClinicInsurance />

      <ClinicAbout />

      {/* ---------- Guía para pacientes ---------- */}
      <section id="guia-pacientes" className="bg-plum-50/60 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Guía para pacientes</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              Entiende tu <span className="text-gradient">endometriosis</span>
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clinicArticles.map((a, i) => (
              <StaggerItem
                key={a.slug}
                className={i === clinicArticles.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <Link
                  href={clinicRoutes.article(a.slug)}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border-b-[3px] border-rose-400 bg-white p-3 shadow-[0_24px_50px_-32px_rgb(69_44_109/0.5)] ring-1 ring-plum-100 transition duration-500 hover:-translate-y-1.5 hover:border-rose-600"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 33vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pt-5 pb-4 text-center">
                    <h3 className="text-xl font-semibold text-plum-900">{a.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{a.text}</p>
                    <span className="mt-4 inline-flex items-center justify-center gap-1 text-sm font-semibold text-rose-600">
                      Leer artículo <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Red de referencia médica ---------- */}
      <section id="medicos" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[2rem] bg-plum-50/70 p-8 ring-1 ring-plum-100 sm:p-10 lg:grid-cols-[auto_1fr_auto]">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-plum-700 text-white">
                <Stethoscope className="h-7 w-7" />
              </span>
              <div>
                <Eyebrow>Para médicos</Eyebrow>
                <h2 className="mt-3 text-2xl font-semibold text-plum-900 sm:text-3xl">¿Tienes una paciente con sospecha de endometriosis?</h2>
                <p className="mt-2 max-w-2xl text-muted">
                  Trabajamos en red con ginecología general, fertilidad, gastroenterología y clínica del dolor. Refiérela con nosotros y, con
                  su autorización, te informamos cuando haya sido atendida para mantener la continuidad de su atención.
                </p>
              </div>
              <a
                href={waReferral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-plum-800"
              >
                <WhatsAppIcon className="h-4 w-4" /> Referir paciente
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Preguntas frecuentes ---------- */}
      <section id="preguntas" className="bg-plum-50/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <Eyebrow>Preguntas frecuentes</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">Resolvemos tus dudas</h2>
            <p className="mt-4 text-lg text-muted">¿Tienes otra pregunta? Escríbenos y te orientamos.</p>
            <a
              href={waEndo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4" /> Hacer una pregunta
            </a>
          </Reveal>
          <Reveal delay={0.1} className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl bg-white p-6 ring-1 ring-plum-100 open:ring-rose-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-plum-900 [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-rose-600 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <ClinicContact />

      <ClinicCTA />
    </>
  );
}
