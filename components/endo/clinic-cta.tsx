import Link from "next/link";
import { Phone } from "lucide-react";
import { clinicWhatsApp } from "@/lib/clinic";
import { contact } from "@/lib/data";
import { Reveal } from "../motion";
import { WhatsAppIcon } from "../ui";

const PRIVACY_URL = "https://circuloginecologica.com/aviso-de-privacidad";

/** Cierre de agenda del sitio de la clínica (sin formulario: no pide datos de salud). */
export function ClinicCTA() {
  return (
    <section id="agendar" className="relative overflow-hidden bg-gradient-to-br from-plum-800 via-plum-700 to-rose-700 py-24 text-white">
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-4xl leading-tight font-semibold sm:text-5xl">Agenda tu valoración en la Clínica de Endometriosis</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
            Escríbenos por WhatsApp o llámanos. Te orientamos sobre la valoración, los estudios y el especialista indicado para tu caso.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={clinicWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" /> Escribir por WhatsApp
            </a>
            <a href={contact.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition hover:bg-white/10">
              <Phone className="h-4 w-4" /> {contact.phone}
            </a>
            <Link href="/#guia-sintomas" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-plum-800 transition hover:bg-rose-50">
              Hacer la guía de síntomas
            </Link>
          </div>
          <p className="mt-8 text-xs text-white/60">
            Tus datos se tratan conforme a nuestro{" "}
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="underline">
              aviso de privacidad
            </a>
            . Por WhatsApp no te pedimos detalles de tu salud hasta que lo autorices.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
