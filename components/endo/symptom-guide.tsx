"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, ArrowLeft, ArrowRight, Info, Phone, RotateCcw, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { contact, waLink } from "@/lib/data";
import { WhatsAppIcon } from "../ui";

/**
 * Guía interactiva de síntomas (módulo 4.7 del plan de crecimiento).
 * - Consentimiento antes de la primera pregunta de salud (módulo 4.0).
 * - Filtro de señales de alarma que deriva a urgencias (módulo 4.8).
 * - Las respuestas viven solo en el navegador: no se envían a ningún servidor ni a píxeles de publicidad.
 *   Solo viajan a WhatsApp si la paciente decide incluirlas en su mensaje.
 *
 * PENDIENTE: el texto de las preguntas y del resultado debe redactarlo o validarlo el especialista.
 */

const PRIVACY_URL = "https://circuloginecologica.com/aviso-de-privacidad";
const REF = "web-guia-sintomas";

const alarmSigns = ["Dolor súbito y muy intenso", "Sangrado muy abundante", "Fiebre con dolor pélvico", "Dolor con posible embarazo"];

const questions = [
  { id: "actividades", text: "¿El dolor con la menstruación te obliga a faltar o dejar tus actividades (escuela, trabajo, vida social)?", short: "Dolor menstrual que limita actividades" },
  { id: "analgesicos", text: "¿Los analgésicos habituales no te alivian el dolor o necesitas cada vez más?", short: "Analgésicos que no alivian" },
  { id: "relaciones", text: "¿Sientes dolor durante o después de las relaciones sexuales?", short: "Dolor en las relaciones" },
  { id: "digestivo", text: "¿Tienes dolor al evacuar u orinar, o síntomas digestivos (inflamación, diarrea, estreñimiento) que empeoran con la regla?", short: "Síntomas digestivos o urinarios" },
  { id: "cronico", text: "¿Tienes dolor pélvico también fuera de los días de menstruación?", short: "Dolor pélvico fuera de la regla" },
  { id: "embarazo", text: "¿Llevas más de un año buscando embarazo sin lograrlo?", short: "Dificultad para embarazarse" },
] as const;

const options = [
  { value: 2, label: "Sí, frecuentemente" },
  { value: 1, label: "A veces" },
  { value: 0, label: "No" },
];

type Step = "consent" | "alarm" | "urgent" | number | "result";

export function SymptomGuide() {
  const [step, setStep] = useState<Step>("consent");
  const [consent, setConsent] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [shareAnswers, setShareAnswers] = useState(false);

  const reset = () => {
    setStep("consent");
    setConsent(false);
    setAnswers({});
    setShareAnswers(false);
  };

  const answer = (id: string, value: number, index: number) => {
    setAnswers((a) => ({ ...a, [id]: value }));
    setStep(index + 1 < questions.length ? index + 1 : "result");
  };

  const positives = questions.filter((q) => (answers[q.id] ?? 0) > 0);
  const strong = questions.filter((q) => answers[q.id] === 2).length;

  const waMessage = [
    "Hola, me gustaría agendar una valoración en la Clínica de Endometriosis.",
    shareAnswers && positives.length ? `Resultados de la guía de síntomas: ${positives.map((q) => q.short.toLowerCase()).join(", ")}.` : "",
    `(ref: ${REF})`,
  ]
    .filter(Boolean)
    .join("\n");

  const progress = typeof step === "number" ? (step + 1) / questions.length : step === "result" ? 1 : 0;

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-[0_30px_70px_-35px_rgb(69_44_109/0.5)] ring-1 ring-plum-100 sm:p-9">
      <div className="absolute inset-x-0 top-0 h-1 bg-plum-100">
        <motion.div className="h-full bg-gradient-to-r from-rose-600 to-plum-500" animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.5 }} />
      </div>

      <AnimatePresence mode="wait">
        {step === "consent" && (
          <motion.div key="consent" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-plum-700 text-white">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold text-plum-900 sm:text-3xl">Antes de empezar</h3>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-plum-700">
              {[`${questions.length} preguntas`, "2 minutos", "Privada"].map((t) => (
                <span key={t} className="rounded-full bg-plum-50 px-3 py-1 ring-1 ring-plum-100">
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Son {questions.length} preguntas sobre síntomas frecuentes en endometriosis. Tus respuestas se quedan en tu dispositivo: no las
              guardamos ni las usamos para publicidad. Al final tú decides si las compartes con nosotras por WhatsApp.
            </p>
            <p className="mt-3 flex gap-2 rounded-2xl bg-plum-50 px-4 py-3 text-sm text-plum-800">
              <Info className="mt-0.5 h-4 w-4 shrink-0" /> Esta guía es educativa y no sustituye una consulta ni da un diagnóstico.
            </p>
            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-ink">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-rose-600" />
              <span>
                Leí el{" "}
                <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-rose-600 underline">
                  aviso de privacidad
                </a>{" "}
                y acepto responder preguntas sobre mi salud.
              </span>
            </label>
            <button
              type="button"
              disabled={!consent}
              onClick={() => setStep("alarm")}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-plum-700 px-6 py-4 text-base font-semibold text-white shadow-lg transition enabled:hover:-translate-y-0.5 enabled:hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              Comenzar la guía <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {step === "alarm" && (
          <motion.div key="alarm" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <p className="text-xs font-semibold tracking-[0.18em] text-rose-600 uppercase">Primero, tu seguridad</p>
            <h3 className="mt-2 text-2xl font-semibold text-plum-900">¿Tienes en este momento alguno de estos síntomas?</h3>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {alarmSigns.map((s) => (
                <li key={s} className="flex items-center gap-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-plum-800">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" /> {s}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => setStep("urgent")} className="rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
                Sí, tengo alguno
              </button>
              <button type="button" onClick={() => setStep(0)} className="rounded-full border border-plum-700/20 px-6 py-3 text-sm font-semibold text-plum-800 transition hover:bg-plum-50">
                No, continuar
              </button>
            </div>
          </motion.div>
        )}

        {step === "urgent" && (
          <motion.div key="urgent" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-600 text-white">
              <AlertTriangle className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold text-plum-900">Acude a urgencias</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Estos síntomas necesitan atención inmediata. Acude al servicio de urgencias más cercano o llama al 911. Cuando estés
              estable, con gusto te valoramos en la clínica.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:911" className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white">
                <Phone className="h-4 w-4" /> Llamar al 911
              </a>
              <a href={contact.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-plum-700/20 px-6 py-3 text-sm font-semibold text-plum-800">
                Clínica: {contact.phone}
              </a>
            </div>
            <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-plum-800">
              <RotateCcw className="h-4 w-4" /> Volver al inicio
            </button>
          </motion.div>
        )}

        {typeof step === "number" && (
          <motion.div key={`q-${step}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
            <p className="text-xs font-semibold tracking-[0.18em] text-rose-600 uppercase">
              Pregunta {step + 1} de {questions.length}
            </p>
            <h3 className="mt-3 min-h-[5.5rem] text-xl leading-snug font-semibold text-plum-900 sm:text-2xl">{questions[step].text}</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => answer(questions[step].id, o.value, step)}
                  className={`rounded-2xl px-4 py-3.5 text-sm font-semibold ring-1 transition hover:-translate-y-0.5 ${
                    answers[questions[step].id] === o.value ? "bg-plum-700 text-white ring-plum-700" : "bg-plum-50/70 text-plum-800 ring-plum-100 hover:ring-rose-300"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(step === 0 ? "alarm" : step - 1)}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-plum-800"
            >
              <ArrowLeft className="h-4 w-4" /> Anterior
            </button>
          </motion.div>
        )}

        {step === "result" && (
          <motion.div key="result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <p className="text-xs font-semibold tracking-[0.18em] text-rose-600 uppercase">Tu orientación</p>
            {positives.length > 0 ? (
              <>
                <h3 className="mt-2 text-2xl font-semibold text-plum-900">
                  {strong >= 2 ? "Tus síntomas ameritan una valoración especializada." : "Vale la pena que un especialista revise tus síntomas."}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Señalaste síntomas que pueden estar relacionados con endometriosis, aunque también tienen otras causas. Solo una valoración
                  con exploración y estudios puede aclararlo.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {positives.map((q) => (
                    <li key={q.id} className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-plum-800 ring-1 ring-rose-100">
                      {q.short}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h3 className="mt-2 text-2xl font-semibold text-plum-900">No marcaste síntomas típicos de endometriosis.</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Si algo te preocupa o tus síntomas cambian, una revisión ginecológica es el mejor siguiente paso.
                </p>
              </>
            )}
            <p className="mt-5 flex gap-2 rounded-2xl bg-plum-50 px-4 py-3 text-xs text-plum-800">
              <Info className="mt-0.5 h-4 w-4 shrink-0" /> Orientación educativa. No es un diagnóstico ni sustituye una consulta médica.
            </p>
            {positives.length > 0 && (
              <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-ink">
                <input type="checkbox" checked={shareAnswers} onChange={(e) => setShareAnswers(e.target.checked)} className="mt-0.5 h-4 w-4 accent-rose-600" />
                Incluir mis respuestas en el mensaje para que el equipo tenga contexto.
              </label>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={waLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" /> Agendar valoración
              </a>
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-plum-800">
                <RotateCcw className="h-4 w-4" /> Repetir guía
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
