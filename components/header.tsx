"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { CalendarHeart, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { contact, nav, waLink } from "@/lib/data";
import { Logo } from "./ui";

export function Header() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "border border-white/60 bg-white/75 shadow-[0_10px_40px_-20px_rgb(69_44_109/0.35)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label="Ginecológica, inicio">
            <Logo className="h-11 w-auto" />
            <span className="hidden leading-tight whitespace-nowrap sm:block lg:hidden">
              <span className="block font-display text-[15px] font-semibold tracking-wide text-plum-800">GINECOLÓGICA</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted">Corporativo médico</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`relative rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors 2xl:px-4 ${
                  isActive(n.href) ? "text-plum-800" : "text-muted hover:text-plum-800"
                }`}
              >
                {isActive(n.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-rose-100"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{n.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={contact.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-plum-800 hover:text-rose-600 2xl:flex"
            >
              <Phone className="h-4 w-4" /> {contact.phone}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-plum-700 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:-translate-y-0.5 hover:bg-plum-800 sm:inline-flex"
            >
              <CalendarHeart className="h-4 w-4" /> Agendar cita
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/80 text-plum-800 shadow-sm lg:hidden"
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
              className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/60 bg-white/95 p-3 shadow-xl backdrop-blur-xl lg:hidden"
            >
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-base font-medium ${
                      isActive(n.href) ? "bg-rose-100 text-plum-800" : "text-ink hover:bg-plum-50"
                    }`}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-plum-700 px-4 py-3 font-semibold text-white"
              >
                <CalendarHeart className="h-4 w-4" /> Agendar cita
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Barra de progreso de lectura */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-rose-600 via-plum-500 to-teal-700"
      />
    </>
  );
}
