import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody, readingMinutes, RelatedCards } from "@/components/article/article-body";
import { ArticleHero } from "@/components/article/article-hero";
import { LeadCTA } from "@/components/lead-cta";
import { loadArticle } from "@/lib/content";
import { endoArticles } from "@/lib/data";

const base = "/centro-endometriosis-guadalajara";

export function generateStaticParams() {
  return endoArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/centro-endometriosis-guadalajara/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = endoArticles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.headline,
    description: a.description,
    alternates: { canonical: `${base}/${a.slug}` },
    openGraph: { title: a.headline, description: a.description, images: [a.image] },
  };
}

export default async function EndoArticlePage({ params }: PageProps<"/centro-endometriosis-guadalajara/[slug]">) {
  const { slug } = await params;
  const a = endoArticles.find((x) => x.slug === slug);
  const article = a && loadArticle("endometriosis", slug);
  if (!a || !article) notFound();

  const related = endoArticles
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3)
    .map((x) => ({ href: `${base}/${x.slug}`, title: x.title, text: x.text, image: x.image }));

  return (
    <>
      <ArticleHero
        crumbs={[{ href: "/", label: "Inicio" }, { href: base, label: "Centro de Endometriosis" }, { label: a.title }]}
        eyebrow="Centro de Endometriosis"
        headline={a.headline}
        description={a.description}
        image={a.image}
        minutes={readingMinutes(article.sections)}
        ctaTopic={`Centro de Endometriosis – ${a.title}`}
      />
      <ArticleBody sections={article.sections} pageTitle={a.title} />
      <RelatedCards title="Más del Centro de Endometriosis" items={related} />
      <LeadCTA />
    </>
  );
}
