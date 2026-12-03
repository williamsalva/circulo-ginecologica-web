import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LeadCTA } from "@/components/lead-cta";
import { Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Clínicas especializadas",
  description: "Infraestructura, estudios diagnósticos, procedimientos y atención integral que ofrecemos en Ginecológica Corporativo, Guadalajara.",
};

// Contenido de circuloginecologica.com/servicios. `href` enlaza a la página de detalle cuando existe.
const units: { title: string; text: string; image: string; href?: string }[] = [
  { title: "Ultrasonido ginecológico especializado", text: "Estudios de imagen dirigidos para evaluación ginecológica y patologías pélvicas.", image: "/images/specialties/ultrasonido.webp" },
  { title: "Salud cervical y VPH", text: "Evaluación especializada para detección, prevención y seguimiento de enfermedades cervicales.", image: "/images/specialties/salud-cervical.webp", href: "/especialidades/vph-resultado-positivo" },
  { title: "Laboratorio clínico", text: "Pruebas diagnósticas y estudios complementarios para una evaluación integral y personalizada.", image: "/images/specialties/laboratorioclinico.webp" },
  { title: "Centro de Endometriosis", text: "Unidad de alta especialidad para detección, diagnóstico, tratamiento y seguimiento, incluyendo casos complejos y endometriosis profunda.", image: "/images/specialties/logoendometrio.webp", href: "/centro-endometriosis-guadalajara" },
  { title: "Laparoscopia ginecológica", text: "Cirugía de mínima invasión con pequeñas incisiones e imagen de alta definición para diagnóstico y tratamiento.", image: "/images/specialties/laparos.webp", href: "/especialidades/laparoscopia" },
  { title: "Cirugía robótica ginecológica", text: "Sistema Da Vinci®: mayor precisión, menor sangrado, menos dolor postoperatorio y mejor recuperación.", image: "/images/specialties/robotica_srv.webp", href: "/especialidades/robotica" },
  { title: "Procedimientos de consultorio", text: "Prevención, diagnóstico, tratamiento y seguimiento oportuno durante la consulta médica.", image: "/images/specialties/consultorio.webp" },
  { title: "Histeroscopia", text: "No todas las histeroscopias necesitan quirófano: diagnóstico y tratamiento de pólipos, miomas submucosos y alteraciones de la cavidad.", image: "/images/specialties/histeroscopia.webp", href: "/especialidades/histeroscopia" },
  { title: "Clínica de VPH y salud cervical", text: "Prevención, diagnóstico y seguimiento especializado de enfermedades cervicales.", image: "/images/specialties/vph.webp", href: "/especialidades/vph-verrugas-laser" },
  { title: "Menopausia y salud hormonal", text: "Perimenopausia, menopausia, terapia hormonal, alternativas no hormonales, composición corporal y salud ósea.", image: "/images/specialties/osteoporosis.webp", href: "/especialidades/climaterio-menopausia" },
  { title: "Oncoginecología", text: "Diagnóstico, seguimiento y tratamiento integral de enfermedades ginecológicas oncológicas.", image: "/images/specialties/oncologia.webp", href: "/especialidades/masa-quiste-tumor-ovario" },
  { title: "Uroginecología y piso pélvico", text: "Evaluación y tratamiento de alteraciones del piso pélvico, incontinencia urinaria y trastornos funcionales.", image: "/images/specialties/pisopelvico.webp" },
  { title: "Rehabilitación de piso pélvico", text: "Fortalecimiento funcional para dolor pélvico, recuperación posquirúrgica e incontinencia urinaria.", image: "/images/specialties/piso-pelv.webp" },
  { title: "Clínica de salud sexual", text: "Atención especializada para el bienestar y la salud sexual femenina.", image: "/images/specialties/salud-sexual.webp" },
  { title: "Ginecología pediátrica y del adolescente", text: "Desarrollo, primera menstruación, dolor, SOP, vacuna contra VPH y acompañamiento respetuoso.", image: "/images/specialties/adolescente.webp", href: "/especialidades/ginecologia-nina-adolescente" },
  { title: "Clínica de anticoncepción", text: "El mejor método es el que se adapta a ti: DIU hormonal o de cobre, implante, métodos diarios u opciones definitivas.", image: "/images/specialties/anticoncep.webp", href: "/especialidades/planificacion-familiar" },
  { title: "Infertilidad y reproducción asistida", text: "Consulta preconcepcional, reserva ovárica y estudio de fertilidad, sin enviarte automáticamente a reproducción asistida.", image: "/images/specialties/infertilidad.webp", href: "/especialidades/fertilidad" },
  { title: "Vacunación integral", text: "Aplicación y seguimiento de esquemas de vacunación para prevención y protección de la salud.", image: "/images/specialties/vacunacion.webp", href: "/especialidades/vph-vacuna" },
  { title: "Clínica de lactancia materna", text: "Acompañamiento y asesoría especializada durante la lactancia y cuidados materno-infantiles.", image: "/images/specialties/lactancia.webp" },
  { title: "Peso y salud metabólica", text: "Composición corporal, metabolismo y salud hormonal con un enfoque multidisciplinario.", image: "/images/specialties/pesosalud.webp", href: "/especialidades/sop-somp" },
];

export default function ServiciosPage() {
  return (
    <>
      <PageHero eyebrow="Unidades de alta especialidad" title="Clínicas" highlight="especializadas" crumb="Clínicas">
        Infraestructura, estudios diagnósticos, procedimientos y atención integral en un solo lugar.
      </PageHero>
      <section className="bg-white pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {units.map((u) => {
              const inner = (
                <>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={u.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-lg leading-snug font-semibold text-plum-900">{u.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{u.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rose-600">
                      {u.href ? "Conocer más" : "Solicitar información"}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-rose-600 to-plum-500 transition-transform duration-500 group-hover:scale-x-100" />
                </>
              );
              const cls =
                "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-plum-100 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(173_71_138/0.55)]";
              return (
                <StaggerItem key={u.title}>
                  {u.href ? (
                    <Link href={u.href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={waLink(`Hola, me gustaría información sobre: ${u.title}.`)} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
      <LeadCTA />
    </>
  );
}
