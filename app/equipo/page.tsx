import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LeadCTA } from "@/components/lead-cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/ui";
import { teamGroups, type Doctor } from "@/lib/data";

export const metadata: Metadata = {
  title: "Equipo médico",
  description: "Conoce al equipo multidisciplinario de Ginecológica en Guadalajara.",
};

function initials(name: string) {
  return name
    .replace(/^(Dra?\.|Lic\.)\s*/, "")
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

function MemberCard({ m, featured }: { m: Doctor; featured: boolean }) {
  return (
    <article className="group h-full text-center">
      <div
        className={`arch relative mx-auto aspect-[3/3.7] w-full overflow-hidden bg-gradient-to-b from-[#b89bd0] via-[#a38bb5] to-[#876d9c] transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_50px_-30px_rgb(69_44_109/0.8)] ${
          featured ? "max-w-xs" : "max-w-[15rem]"
        }`}
      >
        {m.image ? (
          <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
        ) : (
          <span className="absolute inset-0 grid place-items-center font-display text-5xl font-semibold text-white/90">{initials(m.name)}</span>
        )}
      </div>
      <h3 className="mt-5 text-lg leading-snug font-semibold text-plum-900">
        {m.slug ? (
          <Link href={`/doctor/${m.slug}`} className="transition hover:text-rose-600">
            {m.name}
          </Link>
        ) : (
          m.name
        )}
      </h3>
      <p className="text-sm font-medium text-rose-600">{m.role}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
        {m.areas.map((a) => (
          <span key={a} className="rounded-full bg-plum-50 px-3 py-1 text-xs text-plum-700">
            {a}
          </span>
        ))}
      </div>
      {m.site && (
        <a
          href={`https://${m.site}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-plum-700 hover:text-rose-600"
        >
          {m.site} <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </article>
  );
}

export default function EquipoPage() {
  return (
    <>
      <PageHero eyebrow="Equipo multidisciplinario" title="Conoce a nuestro" highlight="equipo" crumb="Equipo médico">
        Integramos experiencia médica, tecnología y trabajo en equipo para ofrecer una atención especializada centrada en cada
        paciente.
      </PageHero>

      <div className="bg-white pb-16">
        {teamGroups.map((g, gi) => (
          <section key={g.title} className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
            <Reveal className="mb-10 flex flex-col gap-2 border-b border-plum-100 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>{g.subtitle}</Eyebrow>
                <h2 className="mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">{g.title}</h2>
              </div>
              <span className="font-display text-5xl font-semibold text-rose-200">{String(gi + 1).padStart(2, "0")}</span>
            </Reveal>
            <Stagger className={`grid gap-x-6 gap-y-12 ${gi === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 lg:grid-cols-4"}`}>
              {g.members.map((m) => (
                <StaggerItem key={m.name}>
                  <MemberCard m={m} featured={gi === 0} />
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        ))}
      </div>
      <LeadCTA />
    </>
  );
}
