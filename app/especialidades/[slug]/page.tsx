import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody, readingMinutes, RelatedCards } from "@/components/article/article-body";
import { ArticleHero } from "@/components/article/article-hero";
import { LeadCTA } from "@/components/lead-cta";
import { loadArticle } from "@/lib/content";
import { specialties } from "@/lib/data";

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/especialidades/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/especialidades/${s.slug}` },
    openGraph: { title: s.headline, description: s.description, images: [s.image] },
  };
}

export default async function EspecialidadPage({ params }: PageProps<"/especialidades/[slug]">) {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  const article = s && loadArticle("especialidades", slug);
  if (!s || !article) notFound();

  // Primero las de la misma categoría, luego el resto, hasta 3.
  const related = [...specialties.filter((x) => x.group === s.group && x.slug !== s.slug), ...specialties.filter((x) => x.group !== s.group)]
    .slice(0, 3)
    .map((x) => ({ href: `/especialidades/${x.slug}`, title: x.title, text: x.text, image: x.image }));

  return (
    <>
      <ArticleHero
        crumbs={[{ href: "/", label: "Inicio" }, { href: "/especialidades", label: "Especialidades" }, { label: s.title }]}
        eyebrow={s.group}
        headline={s.headline}
        description={s.description}
        image={s.image}
        minutes={readingMinutes(article.sections)}
        ctaTopic={s.title}
      />
      <ArticleBody sections={article.sections} pageTitle={s.title} />
      <RelatedCards title="Otras especialidades" items={related} />
      <LeadCTA />
    </>
  );
}
