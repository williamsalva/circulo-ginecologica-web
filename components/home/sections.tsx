import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpenCheck,
  CalendarCheck,
  ClipboardList,
  Cpu,
  HeartHandshake,
  MessageCircleHeart,
  Scale,
  ShieldCheck,
  Sparkle,
  Stethoscope,
  Users,
} from "lucide-react";
import { clinics, leadDoctors, marqueeItems, specialties, teamGroups, values } from "@/lib/data";
import { CountUp, Parallax, Reveal, RotatingBadge, Stagger, StaggerItem } from "../motion";
import { Button, Eyebrow } from "../ui";

/* ---------- Cinta infinita ---------- */
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <section aria-label="Servicios" className="relative border-y border-plum-100 bg-white py-6">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-xl font-medium whitespace-nowrap text-plum-800/80 sm:text-2xl">
              {t}
              <Sparkle className="h-5 w-5 text-rose-400" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Clínicas especializadas ---------- */
export function Clinics() {
  return (
    <section id="clinicas" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow>Nuestras clínicas especializadas</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              Centro especializado <span className="text-gradient">para la mujer</span>
            </h2>
            <p className="mt-4 text-lg text-muted">
              Unidades enfocadas en atención integral, tecnología avanzada y medicina personalizada para cada etapa de tu salud.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Button href="/servicios" variant="soft">
              Ver todas las clínicas <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {clinics.map((c, i) => (
            <StaggerItem key={c.title}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_50px_-30px_rgb(69_44_109/0.45)] ring-1 ring-plum-100 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgb(173_71_138/0.45)]">
                <div className="relative aspect-[4/3.2] overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum-900/60 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-plum-700 backdrop-blur">
                    0{i + 1} · {c.short}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-plum-900">{c.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.text}</p>
                  <Link href={c.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600 after:absolute after:inset-0">
                    Conocer más
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-rose-600 to-plum-500 transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- Misión + cifras ---------- */
const totalTeam = teamGroups.reduce((n, g) => n + g.members.length, 0);

export function Mission() {
  return (
    <section className="relative overflow-hidden bg-plum-50/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative">
          <Reveal x={-40} y={0}>
            <div className="relative ml-auto aspect-[4/5] w-[85%] overflow-hidden rounded-[2.5rem] rounded-tl-[10rem] shadow-2xl">
              <Parallax offset={40} className="absolute -inset-y-12 inset-x-0">
                <Image src="/images/specialties/consultorio.webp" alt="Consulta de ultrasonido en Ginecológica" fill sizes="(min-width: 1024px) 40vw, 85vw" className="object-cover" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal delay={0.25} className="absolute bottom-10 left-0 w-[46%]">
            <div className="overflow-hidden rounded-[2rem] border-8 border-white shadow-xl">
              <div className="relative aspect-square">
                <Image src="/images/specialties/mision.webp" alt="" fill sizes="240px" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <div aria-hidden className="absolute top-6 left-6 h-40 w-40 rounded-full border border-dashed border-rose-400/60" />
          <RotatingBadge
            text="Alta calidad · Trato humano"
            className="absolute top-0 left-[10%] h-28 w-28 rounded-full bg-white text-rose-600 shadow-lg"
          >
            <HeartHandshake className="h-8 w-8 text-plum-700" />
          </RotatingBadge>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Nuestra misión</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              Cuidar la salud <span className="text-gradient">de cada mujer</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Somos un equipo ginecológico de alta especialidad dedicado al diagnóstico, tratamiento y seguimiento integral de
              enfermedades complejas de la mujer, integrando tecnología médica avanzada, cirugía mínimamente invasiva y medicina
              basada en evidencia, con un enfoque humano centrado en la paciente.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid grid-cols-2 gap-4">
            {[
              { n: totalTeam, s: "+", label: "Profesionales de la salud" },
              { n: specialties.length + 1, s: "", label: "Especialidades y servicios" },
              { n: clinics.length, s: "", label: "Clínicas especializadas" },
              { n: 6, s: "", label: "Días de atención a la semana" },
            ].map((st, i) => (
              <StaggerItem
                key={st.label}
                className={`rounded-3xl p-6 ${i === 0 ? "bg-plum-700 text-white" : "bg-white text-plum-900 ring-1 ring-plum-100"}`}
              >
                <p className="font-display text-4xl font-semibold sm:text-5xl">
                  <CountUp to={st.n} suffix={st.s} />
                </p>
                <p className={`mt-2 text-sm ${i === 0 ? "text-white/75" : "text-muted"}`}>{st.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------- Valores ---------- */
const valueIcons = [Award, ShieldCheck, BookOpenCheck, HeartHandshake, Users, Cpu, Stethoscope, Scale];

export function Values() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Nuestros valores</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
            Principios que <span className="text-gradient">nos guían</span>
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = valueIcons[i];
            return (
              <StaggerItem key={v.title}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-plum-100 bg-gradient-to-b from-white to-rose-50/60 p-7 transition duration-500 hover:-translate-y-1 hover:border-rose-200 hover:shadow-[0_24px_50px_-30px_rgb(173_71_138/0.6)]">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-plum-700 text-white transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-rose-600">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-plum-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                  <span className="pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-rose-100 opacity-0 transition duration-500 group-hover:opacity-100" />
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- Especialistas ---------- */
export function TeamPreview() {
  return (
    <section className="relative overflow-hidden bg-blush py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow>Nuestros especialistas</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              Equipo <span className="text-gradient">principal</span>
            </h2>
            <p className="mt-4 text-lg text-muted">Profesionales certificados y comprometidos con tu bienestar.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <Button href="/equipo" variant="outline">
              Conoce a todo el equipo <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {leadDoctors.map((d) => (
            <StaggerItem key={d.name}>
              <article className="group text-center">
                <div className="arch relative mx-auto aspect-[3/3.8] w-full max-w-sm overflow-hidden bg-gradient-to-b from-rose-200 to-plum-300 shadow-[0_30px_60px_-35px_rgb(69_44_109/0.7)]">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 90vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  {/* Bio que sube al pasar el cursor */}
                  <div className="absolute inset-x-3 bottom-3 translate-y-[calc(100%+1rem)] rounded-3xl bg-white/90 p-5 text-left backdrop-blur-md transition duration-500 group-hover:translate-y-0">
                    <p className="text-sm leading-relaxed text-ink">{d.bio}</p>
                    {d.site && (
                      <a
                        href={`https://${d.site}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600"
                      >
                        {d.site} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-plum-900">
                  <Link href={`/doctor/${d.slug}`} className="transition hover:text-rose-600">
                    {d.name}
                  </Link>
                </h3>
                <p className="text-sm font-medium text-rose-600">{d.role}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {d.areas.map((a) => (
                    <span key={a} className="rounded-full bg-white/80 px-3 py-1 text-xs text-plum-700 ring-1 ring-plum-100">
                      {a}
                    </span>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- Visión ---------- */
export function Vision() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-plum-900 text-white">
          <div aria-hidden className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-rose-600/30 blur-3xl" />
          <div aria-hidden className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-teal-700/30 blur-3xl" />
          <div className="relative grid items-center gap-10 p-8 sm:p-14 lg:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.18em] text-rose-200 uppercase">Nuestra visión</span>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Ser referente en salud femenina</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/75">
                Ser un centro ginecológico de alta especialidad con reconocimiento nacional e internacional por su excelencia
                médica, científica y quirúrgica, mediante medicina basada en evidencia, innovación tecnológica y atención
                multidisciplinaria.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Innovación", "Excelencia", "Multidisciplina"].map((t) => (
                  <span key={t} className="rounded-full border border-white/20 px-4 py-2 text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2} scale={0.92} y={0}>
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] rounded-br-[8rem]">
                <Image src="/images/specialties/mision_robot.webp" alt="Cirugía robótica" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cómo agendar ---------- */
export function Steps() {
  const steps = [
    { Icon: MessageCircleHeart, title: "Escríbenos", text: "Por WhatsApp o teléfono, cuéntanos brevemente tu caso." },
    { Icon: CalendarCheck, title: "Agenda tu cita", text: "Te asignamos al especialista ideal y el horario que te acomode." },
    { Icon: ClipboardList, title: "Plan personalizado", text: "Diagnóstico y tratamiento decididos junto contigo." },
  ];
  return (
    <section className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Tu primera visita</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
            Agendar es <span className="text-gradient">muy sencillo</span>
          </h2>
        </Reveal>
        <Stagger className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div aria-hidden className="absolute top-10 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-rose-200 md:block" />
          {steps.map(({ Icon, title, text }, i) => (
            <StaggerItem key={title} className="relative text-center">
              <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-white shadow-[0_15px_40px_-20px_rgb(173_71_138/0.8)] ring-1 ring-rose-100">
                <Icon className="h-8 w-8 text-rose-600" />
                <span className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-plum-700 text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-plum-900">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- Red corporativa ---------- */
export function Network() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-plum-100 bg-plum-50/50 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <Eyebrow>Red corporativa · Sucursal</Eyebrow>
              <h3 className="mt-3 text-2xl font-semibold text-plum-900">Médica Círculo Country</h3>
              <p className="mt-2 max-w-2xl text-muted">
                Clínica especializada en ginecología y obstetricia en el Country Club de Guadalajara, con atención de alta calidad
                en un entorno cómodo y moderno.
              </p>
            </div>
            <Link
              href="https://medicacirculocountry.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-plum-800 ring-1 ring-plum-100 transition hover:-translate-y-0.5 hover:ring-rose-400"
            >
              Visitar sitio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
