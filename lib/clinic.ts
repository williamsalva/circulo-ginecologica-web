import { endoArticles, leadDoctors, specialties, waLink, type Doctor } from "./data";
import { MAIN_URL } from "./site";

/** Etiqueta de origen para atribuir citas por canal (KPI "Origen de pacientes" del plan). */
export const CLINIC_REF = "web-clinica-endo";

export const clinicWhatsApp = waLink(`Hola, me gustaría agendar una valoración en la Clínica de Endometriosis.\n(ref: ${CLINIC_REF})`);

export function clinicWhatsAppWith(topic: string) {
  return waLink(`Hola, me gustaría agendar una valoración en la Clínica de Endometriosis (${topic}).\n(ref: ${CLINIC_REF})`);
}

/* ------------------------------------------------------------------ */
/* Médicos principales                                                 */
/* ------------------------------------------------------------------ */

const bySlug = (slug: string) => leadDoctors.find((d) => d.slug === slug)!;

/** Médicos principales de la clínica y su papel dentro de ella. */
export const coreTeam: { doctor: Doctor; title: string; focus: string[]; lead?: boolean }[] = [
  {
    doctor: bySlug("dr-guillermo-perez-ornelas"),
    title: "Cirujano de endometriosis profunda · Cirugía robótica",
    focus: ["Endometriosis superficial y profunda", "Cirugía robótica Da Vinci", "Laparoscopía avanzada"],
    lead: true,
  },
  {
    doctor: bySlug("dra-maria-fernanda-castillo-plascencia"),
    title: "Cirugía de mínima invasión · Laparoscopía e histeroscopía",
    focus: ["Laparoscopía e histeroscopía", "Tratamiento médico y hormonal", "Seguimiento integral"],
  },
  {
    doctor: bySlug("dra-vania-andrea-ramirez-gonzalez"),
    title: "Cirugía de mínima invasión · Sexualidad y calidad de vida",
    focus: ["Laparoscopía", "Dolor en las relaciones y sexualidad clínica", "Climaterio y salud hormonal"],
  },
];

/* ------------------------------------------------------------------ */
/* Guía para pacientes (artículos que viven en el dominio de la clínica) */
/* ------------------------------------------------------------------ */

export type ClinicArticle = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  text: string;
  image: string;
  source: { dir: "endometriosis" | "especialidades"; slug: string };
};

const robotica = specialties.find((s) => s.slug === "robotica")!;
const fertilidad = specialties.find((s) => s.slug === "fertilidad")!;

export const clinicArticles: ClinicArticle[] = [
  ...endoArticles.map((a) => ({ ...a, source: { dir: "endometriosis" as const, slug: a.slug } })),
  {
    slug: "cirugia-robotica",
    title: "Cirugía robótica",
    headline: robotica.headline,
    description: robotica.description,
    text: "Cómo funciona el sistema Da Vinci y su papel en la endometriosis profunda.",
    image: robotica.image,
    source: { dir: "especialidades", slug: "robotica" },
  },
  {
    slug: "fertilidad",
    title: "Fertilidad",
    headline: fertilidad.headline,
    description: fertilidad.description,
    text: "Endometriosis y búsqueda de embarazo: estudios y siguientes pasos.",
    image: fertilidad.image,
    source: { dir: "especialidades", slug: "fertilidad" },
  },
];

/* ------------------------------------------------------------------ */
/* Rutas                                                               */
/* ------------------------------------------------------------------ */

export const clinicRoutes = {
  home: "/",
  article: (slug: string) => `/guia/${slug}`,
  doctor: (slug: string) => `/especialistas/${slug}`,
};

const coreSlugs = new Set(coreTeam.map((c) => c.doctor.slug));
const articleBySource = new Map(clinicArticles.map((a) => [`${a.source.dir}/${a.source.slug}`, a.slug]));

/**
 * Traduce un enlace interno del contenido (escrito para el sitio principal) a su lugar en el
 * dominio de la clínica. Lo que no existe en la clínica se manda al sitio principal.
 */
export function clinicHref(href: string): { href: string; internal: boolean } {
  href = href.replace(/^https?:\/\/(www\.)?circuloginecologica\.com(?=\/)/, "");
  if (!href.startsWith("/")) return { href, internal: false };
  const [path, hash = ""] = href.split("#");
  const h = hash ? `#${hash}` : "";
  if (path === "/centro-endometriosis-guadalajara" || path === "/centro-endometriosis-guadalajara/") return { href: `/${h}`, internal: true };
  let m = path.match(/^\/centro-endometriosis-guadalajara\/([^/]+)$/);
  if (m && articleBySource.has(`endometriosis/${m[1]}`)) return { href: clinicRoutes.article(articleBySource.get(`endometriosis/${m[1]}`)!) + h, internal: true };
  m = path.match(/^\/especialidades\/([^/]+)$/);
  if (m && articleBySource.has(`especialidades/${m[1]}`)) return { href: clinicRoutes.article(articleBySource.get(`especialidades/${m[1]}`)!) + h, internal: true };
  m = path.match(/^\/doctor\/([^/]+)$/);
  if (m && coreSlugs.has(m[1])) return { href: clinicRoutes.doctor(m[1]) + h, internal: true };
  return { href: `${MAIN_URL}${href}`, internal: false };
}
