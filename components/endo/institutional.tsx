import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_REF, clinicRoutes, clinicWhatsApp } from "@/lib/clinic";
import { contact, values, waLink } from "@/lib/data";
import { Parallax, Reveal, Stagger, StaggerItem } from "../motion";
import { Eyebrow, WhatsAppIcon } from "../ui";

/* ------------------------------------------------------------------ */
/* Qué tratamos                                                        */
/* ------------------------------------------------------------------ */

type Row = { title: string; text: string; href?: string };

const conditions: Row[] = [
  { title: "Endometriosis superficial y ovárica", text: "Focos en peritoneo y quistes de ovario (endometriomas).", href: clinicRoutes.article("entendimiento-endometriosis") },
  { title: "Endometriosis profunda", text: "Cuando afecta intestino, vejiga, uréteres o nervios pélvicos.", href: clinicRoutes.article("endometriosis-profundamente-infiltrante") },
  { title: "Adenomiosis", text: "Tejido endometrial dentro del músculo del útero.", href: clinicRoutes.article("adenomiosis") },
  { title: "Dolor pélvico y menstrual", text: "Dolor que incapacita o no responde a tratamiento.", href: clinicRoutes.article("endometriosis-dolor-pelvico") },
  { title: "Infertilidad asociada", text: "Endometriosis en pacientes que buscan embarazo.", href: clinicRoutes.article("fertilidad") },
];

const services: Row[] = [
  { title: "Consulta especializada", text: "Valoración amplia con historia clínica y exploración.", href: clinicRoutes.article("diagnostico-endometriosis") },
  { title: "Mapeo por ultrasonido", text: "Protocolo para localizar la enfermedad antes de tratar.", href: clinicRoutes.article("mapeo-endometriosis") },
  { title: "Tratamiento médico y hormonal", text: "Control de síntomas sin cirugía cuando es posible." },
  { title: "Cirugía laparoscópica y robótica", text: "Mínima invasión con el sistema Da Vinci.", href: clinicRoutes.article("cirugia-robotica") },
  { title: "Seguimiento integral", text: "Controles y ajustes del tratamiento a largo plazo.", href: clinicRoutes.article("seguimiento-integral") },
];

function RowList({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.18em] text-rose-600 uppercase">{label}</h3>
      <Stagger className="mt-4 border-t border-plum-100">
        {rows.map((r) => {
          const inner = (
            <>
              <span className="min-w-0">
                <span className="block font-display text-xl font-semibold text-plum-900 transition-colors group-hover:text-rose-600">{r.title}</span>
                <span className="mt-1 block text-sm text-muted">{r.text}</span>
              </span>
              {r.href && (
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-plum-700 ring-1 ring-plum-100 transition group-hover:bg-plum-700 group-hover:text-white group-hover:ring-plum-700">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              )}
            </>
          );
          const cls = "group flex items-center justify-between gap-6 border-b border-plum-100 py-5";
          return (
            <StaggerItem key={r.title}>
              {r.href ? (
                <Link href={r.href} className={cls}>
                  {inner}
                </Link>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}

export function ClinicServices() {
  return (
    <section id="servicios" className="bg-plum-50/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>Qué tratamos</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
            Padecimientos y <span className="text-gradient">servicios</span>
          </h2>
          <p className="mt-4 text-lg text-muted">Todo lo relacionado con la endometriosis, del diagnóstico al seguimiento, en un mismo lugar.</p>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <RowList label="Padecimientos" rows={conditions} />
          <RowList label="Servicios" rows={services} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sobre la clínica                                                    */
/* ------------------------------------------------------------------ */

export function ClinicAbout() {
  return (
    <section id="clinica" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal x={-30} y={0}>
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] shadow-2xl">
              <Parallax offset={30} className="absolute -inset-y-8 inset-x-0">
                <Image src="/images/specialties/consultorio.webp" alt="Consultorio de Ginecológica" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal>
            <Eyebrow>Sobre la clínica</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
              La unidad de endometriosis de <span className="text-gradient">Ginecológica</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              La Clínica de Endometriosis forma parte de {contact.fullName}, corporativo médico especializado en la salud integral de la
              mujer en Guadalajara, Jalisco. Reúne en un solo equipo el diagnóstico, la cirugía de alta complejidad, la fertilidad y el
              acompañamiento emocional.
            </p>
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="border-t-2 border-plum-700 pt-5">
                <dt className="font-display text-xl font-semibold text-plum-900">Misión</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">
                  Diagnosticar, tratar y dar seguimiento integral a la endometriosis con tecnología médica avanzada, cirugía mínimamente
                  invasiva y medicina basada en evidencia, con un enfoque humano centrado en la paciente.
                </dd>
              </div>
              <div className="border-t-2 border-rose-400 pt-5">
                <dt className="font-display text-xl font-semibold text-plum-900">Visión</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">
                  Ser un centro de referencia en endometriosis, reconocido por su excelencia médica, científica y quirúrgica, su innovación
                  tecnológica y su atención multidisciplinaria.
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-16 border-t border-plum-100 pt-10">
          <h3 className="text-xs font-semibold tracking-[0.18em] text-rose-600 uppercase">Nuestros valores</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title}>
                <p className="font-semibold text-plum-900">{v.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Seguros                                                             */
/* ------------------------------------------------------------------ */

/**
 * PENDIENTE: confirmar con la clínica las aseguradoras con las que trabaja y la modalidad
 * (pago directo, reembolso o ambas) para listarlas aquí con sus logos.
 */
const insuranceSteps = [
  { title: "Cuéntanos de tu póliza", text: "Dinos con qué aseguradora estás y qué plan tienes. No necesitas saber los detalles de tu cobertura." },
  { title: "Revisamos tu caso", text: "Te orientamos sobre el trámite y preparamos el informe médico y la documentación que pide tu aseguradora." },
  { title: "Programamos tu atención", text: "Con la respuesta de la aseguradora, agendamos tu consulta, estudio o cirugía y te acompañamos en el proceso." },
];

export function ClinicInsurance() {
  const wa = waLink(`Hola, tengo seguro de gastos médicos y quiero saber cómo usarlo en la Clínica de Endometriosis.\n(ref: ${CLINIC_REF}-seguros)`);
  return (
    <section id="seguros" className="bg-plum-50/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <Eyebrow>Seguros de gastos médicos</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
            Trabajamos con <span className="text-gradient">tu seguro</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Atendemos a pacientes con seguro de gastos médicos mayores. Nuestro equipo te ayuda con el trámite ante tu aseguradora para
            que tú te concentres en tu salud.
          </p>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-plum-800"
          >
            <WhatsAppIcon className="h-4 w-4" /> Consultar mi seguro
          </a>
          <p className="mt-6 max-w-md text-xs leading-relaxed text-muted">
            La cobertura, los deducibles y el coaseguro dependen de las condiciones de cada póliza. También atendemos a pacientes sin
            seguro.
          </p>
        </Reveal>
        <Stagger className="border-t border-plum-100">
          {insuranceSteps.map((s, i) => (
            <StaggerItem key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-5 border-b border-plum-100 py-7">
              <span className="font-display text-3xl font-semibold text-plum-300">0{i + 1}</span>
              <div>
                <h3 className="text-xl font-semibold text-plum-900">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contacto                                                            */
/* ------------------------------------------------------------------ */

export function ClinicContact() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsQuery)}`;
  return (
    <section id="contacto" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>Contacto y ubicación</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold text-plum-900 sm:text-5xl">
            Estamos en <span className="text-gradient">Guadalajara</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal>
            <dl className="divide-y divide-plum-100 border-y border-plum-100">
              <div className="flex gap-4 py-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-rose-600" />
                <div>
                  <dt className="font-semibold text-plum-900">Dirección</dt>
                  <dd className="mt-1 text-muted">
                    {contact.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                    <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-plum-700 hover:text-rose-600">
                      Cómo llegar <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-rose-600" />
                <div className="flex-1">
                  <dt className="font-semibold text-plum-900">Horario</dt>
                  <dd className="mt-1 text-muted">
                    {contact.hours.map((h) => (
                      <span key={h.day} className="flex justify-between gap-6">
                        <span>{h.day}</span>
                        <span>{h.time}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-rose-600" />
                <div>
                  <dt className="font-semibold text-plum-900">Teléfono y WhatsApp</dt>
                  <dd className="mt-1 text-muted">
                    <a href={contact.phoneHref} className="block hover:text-rose-600">
                      {contact.phone}
                    </a>
                    <a href={clinicWhatsApp} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#1da851] hover:underline">
                      <WhatsAppIcon className="h-4 w-4" /> Escribir por WhatsApp
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-rose-600" />
                <div>
                  <dt className="font-semibold text-plum-900">Correo</dt>
                  <dd className="mt-1 text-muted">
                    <a href={`mailto:${contact.email}`} className="break-all hover:text-rose-600">
                      {contact.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full min-h-[24rem] overflow-hidden rounded-[2rem] ring-1 ring-plum-100">
              <iframe
                title="Mapa de la Clínica de Endometriosis"
                src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&output=embed`}
                className="h-full min-h-[24rem] w-full grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
