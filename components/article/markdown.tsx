import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowUpRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { clinicHref, clinicWhatsAppWith } from "@/lib/clinic";
import { waLink } from "@/lib/data";
import { isClinicSite } from "@/lib/site";

function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

/** Rutas que existen en este sitio; el resto de links internos se mandan al sitio actual. */
const localPrefixes = ["/especialidades", "/centro-endometriosis-guadalajara", "/equipo", "/doctor/", "/contacto", "/servicios"];

function components(pageTitle: string): Components {
  return {
    p({ node, children }) {
      // Un párrafo que es solo texto en negritas se muestra como frase destacada.
      const only = node?.children.length === 1 && node.children[0].type === "element" && node.children[0].tagName === "strong";
      if (only) {
        return (
          <p className="my-6 rounded-2xl border-l-4 border-rose-400 bg-rose-50 px-5 py-4 font-display text-lg leading-snug font-medium text-plum-800">
            {children}
          </p>
        );
      }
      return <p className="my-4 leading-relaxed text-ink/85">{children}</p>;
    },
    strong: ({ children }) => <strong className="font-semibold text-plum-800">{children}</strong>,
    em: ({ children }) => <em className="text-plum-700">{children}</em>,
    h3: ({ children }) => (
      <h3 className="mt-8 mb-2 flex items-center gap-3 text-xl font-semibold text-plum-900">
        <span aria-hidden className="h-5 w-1 rounded-full bg-gradient-to-b from-rose-600 to-plum-500" />
        <span>{children}</span>
      </h3>
    ),
    h4: ({ children }) => <h4 className="mt-6 mb-1 font-semibold text-plum-800">{children}</h4>,
    ul({ node, children }) {
      const items = node?.children.filter((c) => c.type === "element" && c.tagName === "li") ?? [];
      const short = items.length >= 6 && items.every((li) => JSON.stringify(li).length < 900);
      return <ul className={`my-5 grid gap-2.5 ${short ? "sm:grid-cols-2" : ""}`}>{children}</ul>;
    },
    li({ children }) {
      // En listas numeradas (`ol`) el check se oculta y el número lo pinta un contador CSS.
      return (
        <li className="relative flex items-start gap-3 rounded-2xl bg-white px-4 py-3 text-ink/85 ring-1 ring-plum-100 transition hover:ring-rose-200 [ol>&]:min-h-12 [ol>&]:items-center [ol>&]:pl-14">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600 [ol>li>&]:hidden">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span className="min-w-0 flex-1 [&>p]:my-0">{children}</span>
        </li>
      );
    },
    ol: ({ children }) => <ol className="my-6 grid gap-2.5 [counter-reset:step] [&>li]:[counter-increment:step] [&>li]:before:absolute [&>li]:before:top-1/2 [&>li]:before:left-3 [&>li]:before:grid [&>li]:before:h-8 [&>li]:before:w-8 [&>li]:before:-translate-y-1/2 [&>li]:before:place-items-center [&>li]:before:rounded-full [&>li]:before:bg-plum-700 [&>li]:before:text-sm [&>li]:before:font-bold [&>li]:before:text-white [&>li]:before:content-[counter(step)]">{children}</ol>,
    // En el sitio actual los blockquote son llamados a la acción: se pintan como botones.
    blockquote: ({ children }) => <div className="cta-box my-7 flex flex-wrap gap-3 [&>p]:my-0">{children}</div>,
    hr: () => <hr className="my-8 border-plum-100" />,
    a({ href = "", children }) {
      const label = textOf(children);
      if (href === "/contacto") {
        return (
          <a
            href={isClinicSite ? clinicWhatsAppWith(pageTitle) : waLink(`Hola, vengo de la página "${pageTitle}". ${label}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-link"
          >
            {children}
          </a>
        );
      }
      if (href.startsWith("tel:") || href.startsWith("mailto:")) {
        return (
          <a href={href} className="font-semibold text-rose-600 underline decoration-rose-200 underline-offset-4 hover:decoration-rose-600">
            {children}
          </a>
        );
      }
      // En el sitio de la clínica los enlaces se traducen a sus rutas propias (guía y especialistas).
      if (isClinicSite && (href.startsWith("/") || /^https?:\/\/(www\.)?circuloginecologica\.com\//.test(href))) {
        const mapped = clinicHref(href);
        if (mapped.internal) {
          return (
            <Link href={mapped.href} className="font-semibold text-plum-700 underline decoration-plum-300 underline-offset-4 transition hover:text-rose-600 hover:decoration-rose-600">
              {children}
            </Link>
          );
        }
        href = mapped.href;
      }
      if (href.startsWith("/")) {
        const local = localPrefixes.some((p) => href.startsWith(p));
        if (local) {
          return (
            <Link href={href} className="font-semibold text-plum-700 underline decoration-plum-300 underline-offset-4 transition hover:text-rose-600 hover:decoration-rose-600">
              {children}
            </Link>
          );
        }
        href = `https://circuloginecologica.com${href}`;
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 font-semibold text-plum-700 underline decoration-plum-300 underline-offset-4 transition hover:text-rose-600 hover:decoration-rose-600"
        >
          {children}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      );
    },
  };
}

export function Markdown({ source, pageTitle, inline = false }: { source: string; pageTitle: string; inline?: boolean }) {
  const c = components(pageTitle);
  if (inline) c.p = ({ children }) => <>{children}</>;
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={c}>
      {source}
    </ReactMarkdown>
  );
}
