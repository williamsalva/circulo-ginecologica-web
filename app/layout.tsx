import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { FloatingWhatsApp, Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import { ClinicFooter, ClinicHeader } from "@/components/endo/clinic-chrome";
import { clinicWhatsApp } from "@/lib/clinic";
import { CLINIC_URL, MAIN_URL, isClinicSite } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const mainMetadata: Metadata = {
  metadataBase: new URL(MAIN_URL),
  title: {
    default: "Ginecología y Obstetricia en Guadalajara | Círculo Ginecológica",
    template: "%s | Círculo Ginecológica",
  },
  description:
    "Corporativo médico especializado en la salud integral de la mujer en Guadalajara, Jalisco. Endometriosis, cirugía robótica y laparoscópica, VPH, menopausia, fertilidad y más.",
  icons: { icon: "/logo.svg" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Círculo Ginecológica",
  },
};

const clinicMetadata: Metadata = {
  metadataBase: new URL(CLINIC_URL),
  title: {
    default: "Clínica de Endometriosis en Guadalajara",
    template: "%s | Clínica de Endometriosis",
  },
  description:
    "Clínica especializada en endometriosis en Guadalajara: mapeo por ultrasonido, comité multidisciplinario y cirugía robótica Da Vinci.",
  icons: { icon: "/logo.svg" },
  openGraph: { type: "website", locale: "es_MX", siteName: "Clínica de Endometriosis · Ginecológica" },
};

export const metadata: Metadata = isClinicSite ? clinicMetadata : mainMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth" suppressHydrationWarning className={`${outfit.variable} ${jakarta.variable} antialiased${isClinicSite ? " site-clinica" : ""}`}>
      <body className="min-h-screen overflow-x-clip">
        <MotionProvider>
          {isClinicSite ? <ClinicHeader /> : <Header />}
          <main>{children}</main>
          {isClinicSite ? <ClinicFooter /> : <Footer />}
          <FloatingWhatsApp href={isClinicSite ? clinicWhatsApp : undefined} />
        </MotionProvider>
      </body>
    </html>
  );
}
