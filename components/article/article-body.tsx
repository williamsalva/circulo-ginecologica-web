import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ListTree } from "lucide-react";
import type { Section } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "../motion";
import { Eyebrow } from "../ui";
import { Markdown } from "./markdown";
import { Toc } from "./toc";

export function ArticleBody({ sections, pageTitle }: { sections: Section[]; pageTitle: string }) {
  // El bloque final "Círculo Ginecológica" es solo un cierre con botón: no va en el índice.
  const toc = sections.filter((s) => s.heading && s.heading !== "Círculo Ginecológica").map(({ id, heading, number }) => ({ id, heading, number }));

  return (
    <section id="contenido" className="bg-white pb-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-6 sm:px-8 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6">
            <Toc items={toc} />
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl">
          {toc.length > 2 && (
            <details className="group mb-8 rounded-2xl bg-plum-50 p-4 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-plum-800">
                <ListTree className="h-4 w-4 text-rose-600" /> En esta página ({toc.length} temas)
              </summary>
              <ol className="mt-3 space-y-1.5 text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-muted hover:text-rose-600">
                      {t.number ? `${t.number}. ` : ""}
                      {t.heading.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {sections.map((s, i) => (
            <Reveal key={s.id} y={24}>
              <article id={s.id} className={`scroll-mt-28 ${i > 0 ? "border-t border-plum-100 pt-12" : ""} pb-12`}>
                {s.heading && (
                  <h2 className="flex items-start gap-4 text-2xl leading-tight font-semibold text-plum-900 sm:text-3xl">
                    {s.number && (
                      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose-600 to-plum-700 font-display text-base text-white shadow-md">
                        {s.number}
                      </span>
                    )}
                    <span>
                      <Markdown source={s.heading} pageTitle={pageTitle} inline />
                    </span>
                  </h2>
                )}
                <div className={s.heading ? "mt-4" : ""}>
                  <Markdown source={s.body} pageTitle={pageTitle} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedCards({
  title,
  items,
}: {
  title: string;
  items: { href: string; title: string; text: string; image: string }[];
}) {
  if (!items.length) return null;
  return (
    <section className="bg-plum-50/60 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Sigue leyendo</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">{title}</h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <StaggerItem key={r.href}>
              <Link
                href={r.href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-plum-100 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(173_71_138/0.55)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={r.image} alt="" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-plum-900">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{r.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rose-600">
                    Leer más <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Minutos de lectura aproximados (200 palabras/min). */
export function readingMinutes(sections: Section[]) {
  const words = sections.reduce((n, s) => n + `${s.heading} ${s.body}`.split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 200));
}
