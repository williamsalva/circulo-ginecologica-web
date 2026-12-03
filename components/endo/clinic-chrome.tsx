"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, CalendarHeart, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { clinicWhatsApp } from "@/lib/clinic";
import { contact } from "@/lib/data";
import { MAIN_URL } from "@/lib/site";
import { Logo, WhatsAppIcon } from "../ui";

/** Header y footer del sitio de la Clínica de Endometriosis (dominio propio). */

const PRIVACY_URL = "https://circuloginecologica.com/aviso-de-privacidad";

const clinicNav = [
  { href: "/#equipo", label: "Especialistas" },
  { href: "/#servicios", label: "Qué tratamos" },
  { href: "/#recorrido", label: "Recorrido" },
  { href: "/#guia-sintomas", label: "Guía de síntomas" },
  { href: "/#seguros", label: "Seguros" },
  { href: "/#contacto", label: "Contacto" },
];

const footerNav = [
  {
    title: "La clínica",
    links: [
      { href: "/#clinica", label: "Sobre la clínica" },
      { href: "/#equipo", label: "Especialistas" },
      { href: "/#servicios", label: "Qué tratamos" },
      { href: "/#recorrido", label: "Tu recorrido" },
      { href: "/#robotica", label: "Cirugía robótica" },
      { href: "/#seguros", label: "Seguros" },
    ],
  },
  {
    title: "Pacientes",
    links: [
      { href: "/#guia-sintomas", label: "Guía de síntomas" },
      { href: "/#guia-pacientes", label: "Guía para pacientes" },
      { href: "/#preguntas", label: "Preguntas frecuentes" },
      { href: "/#medicos", label: "Para médicos" },
      { href: "/#contacto", label: "Contacto y ubicación" },
    ],
  },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Clínica de Endometriosis, inicio">
      <Logo light={light} className="h-9 w-auto sm:h-11" />
      <span className="leading-tight whitespace-nowrap">
        <span className={`block font-display text-[13px] font-semibold tracking-wide sm:text-[15px] ${light ? "text-white" : "text-plum-800"}`}>CLÍNICA DE ENDOMETRIOSIS</span>
        <span className={`block text-[9px] font-medium tracking-[0.18em] uppercase sm:text-[10px] ${light ? "text-white/60" : "text-muted"}`}>
          por Ginecológica<span className="hidden sm:inline"> · Guadalajara</span>
        </span>
      </span>
    </Link>
  );
}

export function ClinicHeader() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all duration-500 sm:px-6 ${
          scrolled ? "border border-white/60 bg-white/75 shadow-[0_10px_40px_-20px_rgb(69_44_109/0.35)] backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <Brand />
        <nav className="hidden items-center gap-1 xl:flex">
          {clinicNav.map((n) =>
            n.href === "/#guia-sintomas" ? (
              <a
                key={n.href}
                href={n.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-2 text-sm font-semibold whitespace-nowrap text-rose-700 ring-1 ring-rose-200 transition-colors hover:bg-rose-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
                {n.label}
              </a>
            ) : (
              <a key={n.href} href={n.href} className="rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-rose-100 hover:text-plum-800">
                {n.label}
              </a>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={clinicWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-plum-700 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:-translate-y-0.5 hover:bg-plum-800 sm:inline-flex"
          >
            <CalendarHeart className="h-4 w-4" /> Agendar valoración
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/80 text-plum-800 shadow-sm xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/60 bg-white/95 p-3 shadow-xl backdrop-blur-xl xl:hidden"
          >
            {clinicNav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-plum-800 hover:bg-rose-50">
                {n.label}
              </a>
            ))}
            <a
              href={clinicWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-plum-700 px-4 py-3 font-semibold text-white"
            >
              <CalendarHeart className="h-4 w-4" /> Agendar valoración
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.span aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-rose-600 to-plum-500" />
    </motion.header>
  );
}

export function ClinicFooter() {
  return (
    <footer className="relative overflow-hidden bg-plum-950 text-white/80">
      <div aria-hidden className="absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-rose-600/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Brand light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Clínica especializada en endometriosis y dolor pélvico complejo, parte de {contact.fullName} en Guadalajara, Jalisco.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={clinicWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <a href={MAIN_URL} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10">
              Conoce Ginecológica <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-white uppercase">{col.title}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-rose-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="text-sm font-semibold tracking-[0.18em] text-white uppercase">Contacto</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                {contact.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <a href={contact.phoneHref} className="flex gap-3 transition hover:text-rose-200">
                <Phone className="h-4 w-4 shrink-0 text-rose-400" /> {contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>
                {contact.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: <span className="text-white/60">{h.time}</span>
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/50 sm:flex-row sm:px-8">
          <p>© 2026 {contact.fullName}. Todos los derechos reservados.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose-200">
              Aviso de privacidad
            </a>
            <span>La información de este sitio es educativa y no sustituye una consulta médica.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
