/**
 * Este proyecto genera dos sitios con dominios distintos:
 *  - "main":    sitio de Ginecológica (circuloginecologica.com)
 *  - "clinica": sitio de la Clínica de Endometriosis (dominio propio)
 *
 * Se elige con NEXT_PUBLIC_SITE=clinica al correr `next dev` / `next build`.
 * Cada sitio se despliega por separado con su propio dominio.
 */
export type SiteId = "main" | "clinica";

export const SITE: SiteId = process.env.NEXT_PUBLIC_SITE === "clinica" ? "clinica" : "main";
export const isClinicSite = SITE === "clinica";

const isProd = process.env.NODE_ENV === "production";

/**
 * URL pública de cada sitio. En desarrollo: localhost:3000 y localhost:3002.
 * PENDIENTE: definir NEXT_PUBLIC_CLINIC_SITE_URL con el dominio real de la clínica antes de publicar.
 */
export const MAIN_URL = (process.env.NEXT_PUBLIC_MAIN_SITE_URL ?? (isProd ? "https://circuloginecologica.com" : "http://localhost:3000")).replace(/\/$/, "");
export const CLINIC_URL = (process.env.NEXT_PUBLIC_CLINIC_SITE_URL ?? "http://localhost:3002").replace(/\/$/, "");

/** Ruta interna donde vive la página de la clínica (en su dominio se sirve en "/"). */
export const CLINIC_PATH = "/clinica-endometriosis-guadalajara";

/** Enlace a una página del sitio principal: relativo en el sitio principal, absoluto desde la clínica. */
export function mainHref(path: string) {
  return isClinicSite ? `${MAIN_URL}${path}` : path;
}
