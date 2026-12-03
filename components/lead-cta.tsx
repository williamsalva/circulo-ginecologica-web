"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contact, infoSpecialties, specialties, waLink } from "@/lib/data";
import { Reveal } from "./motion";
import { WhatsAppIcon } from "./ui";

const field =
  "w-full rounded-2xl border border-plum-100 bg-plum-50/60 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-100";

/**
 * Formulario de primera cita. No guarda datos: arma el mensaje y abre
 * WhatsApp con el texto prellenado (el sitio actual tampoco agenda en línea).
 */
export function LeadCTA() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      "Hola, me gustaría agendar una consulta.",
      `Nombre: ${data.get("nombre")}`,
      data.get("telefono") ? `Teléfono: ${data.get("telefono")}` : "",
      data.get("motivo") ? `Motivo: ${data.get("motivo")}` : "",
      data.get("mensaje") ? `Comentarios: ${data.get("mensaje")}` : "",
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="agendar" className="relative overflow-hidden bg-gradient-to-br from-plum-800 via-plum-700 to-rose-700 py-24 sm:py-28">
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none" viewBox="0 0 800 400">
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M-50 ${60 + i * 22} C 200 ${-40 + i * 30}, 500 ${260 + i * 8}, 850 ${40 + i * 25}`} fill="none" stroke="white" strokeWidth="1" />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_28rem]">
        <Reveal className="text-white">
          <h2 className="text-4xl leading-tight font-semibold sm:text-5xl">
            ¿Lista para cuidar
            <br /> tu salud?
          </h2>
          <p className="mt-6 max-w-lg text-lg text-white/80">
            Agenda tu consulta hoy mismo. Nuestro equipo está listo para atenderte con la calidad y calidez que mereces.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" /> Escribir por WhatsApp
            </a>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {contact.phone}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} y={40}>
          <div className="relative rounded-[2rem] bg-white p-7 shadow-2xl sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
                    <CheckCircle2 className="h-16 w-16 text-teal-700" />
                  </motion.span>
                  <h3 className="mt-4 text-2xl font-semibold text-plum-900">¡Gracias!</h3>
                  <p className="mt-2 text-sm text-muted">Te abrimos WhatsApp con tu mensaje listo para enviar.</p>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-rose-600">
                    Enviar otra solicitud
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h3 className="text-xl font-semibold text-plum-900">Deja tus datos y agenda</h3>
                  <p className="mt-1 text-sm text-muted">Te respondemos por WhatsApp en horario de atención.</p>
                  <div className="mt-6 space-y-3">
                    <label className="sr-only" htmlFor="nombre">
                      Nombre
                    </label>
                    <input id="nombre" name="nombre" required placeholder="Nombre completo*" className={field} />
                    <label className="sr-only" htmlFor="telefono">
                      Teléfono
                    </label>
                    <input id="telefono" name="telefono" type="tel" placeholder="Teléfono" className={field} />
                    <label className="sr-only" htmlFor="motivo">
                      Motivo de consulta
                    </label>
                    <select id="motivo" name="motivo" defaultValue="" className={field}>
                      <option value="">Motivo de consulta</option>
                      {[...specialties, ...infoSpecialties].map((s) => (
                        <option key={s.title}>{s.title}</option>
                      ))}
                      <option>Endometriosis / dolor pélvico</option>
                      <option>Otro</option>
                    </select>
                    <label className="sr-only" htmlFor="mensaje">
                      Comentarios
                    </label>
                    <textarea id="mensaje" name="mensaje" rows={3} placeholder="¿Cuál es tu caso? (opcional)" className={`${field} resize-none`} />
                  </div>
                  <button
                    type="submit"
                    className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-plum-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Quiero agendar <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </button>
                  <p className="mt-3 text-center text-[11px] text-muted">
                    Al continuar aceptas nuestro{" "}
                    <a href="https://circuloginecologica.com/aviso-de-privacidad" className="underline">
                      aviso de privacidad
                    </a>
                    .
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
