import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Globe } from "lucide-react";
import { LeadCTA } from "@/components/lead-cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Eyebrow, WhatsAppIcon } from "@/components/ui";
import { endoArticles, leadDoctors, specialties, waLink } from "@/lib/data";

export function generateStaticParams() {
  return leadDoctors.map((d) => ({ slug: d.slug! }));
}

export async function generateMetadata({ params }: PageProps<"/doctor/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = leadDoctors.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: d.name, description: d.longBio?.[0] ?? d.bio, alternates: { canonical: `/doctor/${slug}` } };
}

/** Páginas de especialidad cuyo contenido menciona/enlaza a este médico. */
function pagesMentioning(slug: string) {
  const read = (dir: string, s: string) => {
    try {
      return fs.readFileSync(path.join(process.cwd(), "content", dir, `${s}.md`), "utf8");
    } catch {
      return "";
    }
  };
  return [
    ...specialties.filter((s) => read("especialidades", s.slug).includes(`/doctor/${slug}`)).map((s) => ({ href: `/especialidades/${s.slug}`, title: s.title })),
    ...endoArticles.filter((a) => read("endometriosis", a.slug).includes(`/doctor/${slug}`)).map((a) => ({ href: `/centro-endometriosis-guadalajara/${a.slug}`, title: a.title })),
  ];
}

export default async function DoctorPage({ params }: PageProps<"/doctor/[slug]">) {
  const { slug } = await params;
  const d = leadDoctors.find((x) => x.slug === slug);
  if (!d) notFound();
  const pages = pagesMentioning(slug);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-blush pt-32 pb-20 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[22rem_1fr]">
          <Reveal y={50}>
            <div className="arch relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden bg-gradient-to-b from-rose-200 to-plum-300 shadow-2xl ring-8 ring-white/70">
              <Image src={d.image} alt={d.name} fill preload sizes="320px" className="object-cover object-top" />
            </div>
          </Reveal>
          <div>
            <nav aria-label="Ruta" className="mb-5 flex items-center gap-1 text-sm text-muted">
              <Link href="/" className="hover:text-rose-600">
                Inicio
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/equipo" className="hover:text-rose-600">
                Equipo
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-plum-800">{d.short}</span>
            </nav>
            <Reveal>
              <Eyebrow>{d.role}</Eyebrow>
              <h1 className="mt-4 text-4xl leading-tight font-semibold text-plum-900 sm:text-5xl">{d.name}</h1>
              <div className="mt-5 flex flex-wrap gap-2">
                {d.areas.map((a) => (
                  <span key={a} className="rounded-full bg-white/80 px-3 py-1.5 text-sm text-plum-700 ring-1 ring-plum-100">
                    {a}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(`Hola, me gustaría agendar una consulta con ${d.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-plum-800"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Agendar con {d.short.split(" ")[0]} {d.short.split(" ")[1]}
                </a>
                {d.site && (
                  <a
                    href={`https://${d.site}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-plum-700/20 bg-white/60 px-6 py-3 text-sm font-semibold text-plum-800 transition hover:bg-white"
                  >
                    <Globe className="h-4 w-4" /> {d.site}
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="text-3xl font-semibold text-plum-900">Sobre {d.short.split(" ").slice(0, 2).join(" ")}</h2>
            {d.longBio?.map((p, i) => (
              <p key={i} className={`mt-4 leading-relaxed ${i === 0 ? "font-display text-xl text-plum-800" : "text-ink/85"}`}>
                {p}
              </p>
            ))}
          </Reveal>
          {pages.length > 0 && (
            <Reveal delay={0.15}>
              <div className="rounded-[2rem] bg-plum-50 p-7">
                <h2 className="text-lg font-semibold text-plum-900">Te puede atender en</h2>
                <Stagger className="mt-4 space-y-2">
                  {pages.map((p) => (
                    <StaggerItem key={p.href}>
                      <Link
                        href={p.href}
                        className="group flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-medium text-plum-800 ring-1 ring-plum-100 transition hover:ring-rose-300"
                      >
                        {p.title}
                        <ArrowUpRight className="h-4 w-4 text-rose-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          )}
        </div>
      </section>
      <LeadCTA />
    </>
  );
}
