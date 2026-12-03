import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { LeadCTA } from "@/components/lead-cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { WhatsAppIcon } from "@/components/ui";
import { contact, waLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Dirección, teléfono, correo y horarios de Ginecológica en Country Club, Guadalajara.",
};

export default function ContactoPage() {
  const cards = [
    { Icon: MapPin, title: "Dirección", lines: contact.address, href: `https://maps.google.com/?q=${encodeURIComponent(contact.mapsQuery)}` },
    { Icon: Phone, title: "Teléfono", lines: [contact.phone], href: contact.phoneHref },
    { Icon: WhatsAppIcon, title: "WhatsApp", lines: ["33 2710 0721", "Respuesta en horario de atención"], href: waLink() },
    { Icon: Mail, title: "Correo", lines: [contact.email], href: `mailto:${contact.email}` },
  ];

  return (
    <>
      <PageHero eyebrow="Contacto" title="Estamos aquí" highlight="para ti" crumb="Contacto">
        Visítanos en Country Club, Guadalajara, o escríbenos y con gusto te orientamos para agendar tu consulta.
      </PageHero>

      <section className="bg-white pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ Icon, title, lines, href }) => (
              <StaggerItem key={title}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group block h-full rounded-3xl border border-plum-100 bg-gradient-to-b from-white to-rose-50/60 p-6 transition duration-500 hover:-translate-y-1 hover:border-rose-200 hover:shadow-[0_24px_50px_-30px_rgb(173_71_138/0.6)]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-plum-700 text-white transition group-hover:bg-rose-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold text-plum-900">{title}</h2>
                  {lines.map((l) => (
                    <p key={l} className="text-sm break-words text-muted">
                      {l}
                    </p>
                  ))}
                </a>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_22rem]">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] ring-1 ring-plum-100">
                <iframe
                  title="Mapa de Ginecológica"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&output=embed`}
                  className="h-[26rem] w-full grayscale-[30%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="h-full rounded-[2rem] bg-plum-900 p-8 text-white">
                <Clock className="h-8 w-8 text-rose-200" />
                <h2 className="mt-4 text-2xl font-semibold">Horario de atención</h2>
                <ul className="mt-6 divide-y divide-white/10">
                  {contact.hours.map((h) => (
                    <li key={h.day} className="flex justify-between py-3 text-sm">
                      <span className="text-white/75">{h.day}</span>
                      <span className="font-semibold">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs text-white/60">
                  Este sitio no atiende urgencias. En caso de emergencia llama al 911.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <LeadCTA />
    </>
  );
}
