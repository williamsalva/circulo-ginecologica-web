import type { Metadata } from "next";
import { LeadCTA } from "@/components/lead-cta";
import { PageHero } from "@/components/page-hero";
import { SpecialtiesGrid } from "@/components/specialties-grid";

export const metadata: Metadata = {
  title: "Especialidades",
  description: "Catálogo de especialidades ginecológicas y obstétricas del corporativo médico en Guadalajara.",
};

export default function EspecialidadesPage() {
  return (
    <>
      <PageHero eyebrow="Especialidades" title="Atención para cada" highlight="etapa de tu vida" crumb="Especialidades">
        Catálogo de especialidades ginecológicas y obstétricas: desde la prevención y el check-up hasta la cirugía robótica de
        alta precisión.
      </PageHero>
      <SpecialtiesGrid />
      <LeadCTA />
    </>
  );
}
