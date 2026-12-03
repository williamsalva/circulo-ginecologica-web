import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Bot, ChevronRight } from "lucide-react";
import { ClinicCTA } from "@/components/endo/clinic-cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow, WhatsAppIcon } from "@/components/ui";
import { CLINIC_REF, clinicArticles, clinicRoutes, coreTeam } from "@/lib/clinic";
import { waLink } from "@/lib/data";

/** Perfil de los médicos principales, servido en el dominio de la clínica como /especialistas/<slug>. */

export function generateStaticParams() {
  return coreTeam.map((c) => ({ slug: c.doctor.slug! }));
}

export async function generateMetadata({ params }: PageProps<"/clinica-endometriosis-guadalajara/especialistas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = coreTeam.find((x) => x.doctor.slug === slug);
  if (!c) return {};
  return {
    title: `${c.doctor.name} · ${c.title}`,
    description: c.doctor.longBio?.[0] ?? c.doctor.bio,
    alternates: { canonical: clinicRoutes.doctor(slug) },
  };
}

/** Artículos de la guía cuyo contenido enlaza al perfil de este médico. */
function articlesMentioning(slug: string) {
  return clinicArticles.filter((a) => {
    try {
      return fs.readFileSync(path.join(process.cwd(), "content", a.source.dir, `${a.source.slug}.md`), "utf8").includes(`/doctor/${slug}`);
    } catch {
      return false;
    }
  });
}

export default async function ClinicDoctorPage({ params }: PageProps<"/clinica-endometriosis-guadalajara/especialistas/[slug]">) {
  const { slug } = await params;
  const c = coreTeam.find((x) => x.doctor.slug === slug);
  if (!c) notFound();
  const { doctor: d } = c;
  const mentions = articlesMentioning(slug);
  const others = coreTeam.filter((x) => x.doctor.slug !== slug);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-blush pt-32 pb-20 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[22rem_1fr]">
          <Reveal y={50}>
            <div className="arch relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden bg-gradient-to-b from-rose-200 to-plum-300 shadow-2xl ring-8 ring-white/70">
              <Image src={d.image} alt={d.name} fill preload sizes="320px" className="object-cover object-top" />
              {c.lead && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-plum-900/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  <Bot className="h-3.5 w-3.5" /> Cirugía robótica
                </span>
              )}
            </div>
          </Reveal>
          <div>
            <nav aria-label="Ruta" className="mb-5 flex flex-wrap items-center gap-1 text-sm text-muted">
              <Link href="/" className="hover:text-rose-600">
                Clínica de Endometriosis
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/#equipo" className="hover:text-rose-600">
                Especialistas
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-plum-800">{d.short}</span>
            </nav>
            <Reveal>
              <Eyebrow>{c.title}</Eyebrow>
              <h1 className="mt-4 text-4xl leading-tight font-semibold text-plum-900 sm:text-5xl">{d.name}</h1>
              <div className="mt-5 flex flex-wrap gap-2">
                {c.focus.map((f) => (
                  <span key={f} className="rounded-full bg-white/80 px-3 py-1.5 text-sm text-plum-700 ring-1 ring-plum-100">
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(`Hola, me gustaría agendar una valoración con ${d.name}.\n(ref: ${CLINIC_REF})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Agendar con {d.short}
                </a>
                <Link href="/#guia-sintomas" className="inline-flex items-center gap-2 rounded-full border border-plum-700/20 bg-white/60 px-6 py-3 text-sm font-semibold text-plum-800 transition hover:bg-white">
                  Hacer la guía de síntomas
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Eyebrow>Sobre {d.short}</Eyebrow>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
              {(d.longBio ?? [d.bio]).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          {mentions.length > 0 && (
            <Reveal delay={0.1}>
              <div className="rounded-[2rem] bg-plum-50/70 p-7 ring-1 ring-plum-100">
                <h2 className="text-lg font-semibold text-plum-900">En la guía para pacientes</h2>
                <ul className="mt-4 space-y-2">
                  {mentions.map((a) => (
                    <li key={a.slug}>
                      <Link href={clinicRoutes.article(a.slug)} className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-plum-800 ring-1 ring-plum-100 hover:ring-rose-300">
                        {a.title}
                        <ArrowUpRight className="h-4 w-4 text-rose-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-plum-50/60 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <Eyebrow>Equipo de la clínica</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-plum-900">Conoce a los demás especialistas</h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2">
            {others.map(({ doctor, title }) => (
              <StaggerItem key={doctor.slug}>
                <Link
                  href={clinicRoutes.doctor(doctor.slug!)}
                  className="group flex items-center gap-5 rounded-[2rem] bg-white p-5 ring-1 ring-plum-100 transition hover:-translate-y-1 hover:ring-rose-300"
                >
                  <div className="arch relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-gradient-to-b from-rose-200 to-plum-300">
                    <Image src={doctor.image} alt={doctor.name} fill sizes="96px" className="object-cover object-top" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-plum-900">{doctor.name}</h3>
                    <p className="mt-1 text-sm text-rose-600">{title}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-plum-700">
                      Ver perfil <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <ClinicCTA />
    </>
  );
}
