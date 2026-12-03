import { NextResponse, type NextRequest } from "next/server";
import { CLINIC_PATH, CLINIC_URL, MAIN_URL, isClinicSite } from "@/lib/site";

/** Secciones que viven en el dominio de la clínica además de su página principal. */
const CLINIC_SECTIONS = /^\/(guia|especialistas)(\/|$)/;

/**
 * Separa los dos dominios que salen de este proyecto:
 *  - Sitio de la clínica: "/" es la clínica, y /guia/* y /especialistas/* son sus artículos y perfiles.
 *    Cualquier otra página se redirige al sitio principal.
 *  - Sitio principal: todo lo de la clínica se redirige a su dominio.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const insideClinic = pathname === CLINIC_PATH || pathname.startsWith(`${CLINIC_PATH}/`);
  const clinicPublicPath = insideClinic ? pathname.slice(CLINIC_PATH.length) || "/" : pathname;

  if (isClinicSite) {
    if (pathname === "/") return NextResponse.rewrite(new URL(CLINIC_PATH, request.url));
    if (CLINIC_SECTIONS.test(pathname)) return NextResponse.rewrite(new URL(`${CLINIC_PATH}${pathname}${search}`, request.url));
    if (insideClinic) return NextResponse.redirect(new URL(`${clinicPublicPath}${search}`, request.url), 308);
    return NextResponse.redirect(`${MAIN_URL}${pathname}${search}`, 308);
  }

  if (insideClinic) return NextResponse.redirect(`${CLINIC_URL}${clinicPublicPath}${search}`, 308);
  return NextResponse.next();
}

export const config = {
  // Solo páginas: deja fuera recursos de Next, imágenes y archivos estáticos.
  matcher: ["/((?!_next/|api/|images/|.*\\..*).*)"],
};
