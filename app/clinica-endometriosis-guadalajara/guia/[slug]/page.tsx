import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody, readingMinutes, RelatedCards } from "@/components/article/article-body";
import { ArticleHero } from "@/components/article/article-hero";
import { ClinicCTA } from "@/components/endo/clinic-cta";
import { clinicArticles, clinicRoutes } from "@/lib/clinic";
import { loadArticle } from "@/lib/content";

/** Artículos de la guía para pacientes, servidos en el dominio de la clínica como /guia/<slug>. */

export function generateStaticParams() {
  return clinicArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/clinica-endometriosis-guadalajara/guia/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = clinicArticles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.headline,
    description: a.description,
    alternates: { canonical: clinicRoutes.article(a.slug) },
    openGraph: { title: a.headline, description: a.description, images: [a.image] },
  };
}

export default async function ClinicArticlePage({ params }: PageProps<"/clinica-endometriosis-guadalajara/guia/[slug]">) {
  const { slug } = await params;
  const a = clinicArticles.find((x) => x.slug === slug);
  const article = a && loadArticle(a.source.dir, a.source.slug);
  if (!a || !article) notFound();

  const related = clinicArticles
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3)
    .map((x) => ({ href: clinicRoutes.article(x.slug), title: x.title, text: x.text, image: x.image }));

  return (
    <>
      <ArticleHero
        crumbs={[{ href: "/", label: "Clínica de Endometriosis" }, { href: "/#guia-pacientes", label: "Guía para pacientes" }, { label: a.title }]}
        eyebrow="Guía para pacientes"
        headline={a.headline}
        description={a.description}
        image={a.image}
        minutes={readingMinutes(article.sections)}
        ctaTopic={`Clínica de Endometriosis – ${a.title}`}
      />
      <ArticleBody sections={article.sections} pageTitle={a.title} />
      <RelatedCards title="Más de la guía para pacientes" items={related} />
      <ClinicCTA />
    </>
  );
}
