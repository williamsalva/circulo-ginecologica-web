import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contact, nav, waLink } from "@/lib/data";
import { Logo, WhatsAppIcon } from "./ui";

function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function Facebook({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum-950 text-white/80">
      <div aria-hidden className="absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-rose-600/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 left-[-10%] h-[24rem] w-[24rem] rounded-full bg-teal-700/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-10 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo light className="h-14 w-auto" />
            <span className="font-display text-lg font-semibold tracking-wide text-white">GINECOLÓGICA</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{contact.tagline}</p>
          <div className="mt-6 flex gap-3">
            {[
              { href: contact.instagram, label: "Instagram", Icon: Instagram },
              { href: contact.facebook, label: "Facebook", Icon: Facebook },
              { href: waLink(), label: "WhatsApp", Icon: WhatsAppIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:-translate-y-0.5 hover:border-rose-400 hover:bg-rose-600"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Navegación</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-rose-200">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://circuloginecologica.com/aviso-de-privacidad" className="transition hover:text-rose-200">
                Aviso de privacidad
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Contacto</h3>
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
            <li>
              <a href={`mailto:${contact.email}`} className="flex gap-3 break-all transition hover:text-rose-200">
                <Mail className="h-4 w-4 shrink-0 text-rose-400" /> {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Horario</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {contact.hours.map((h) => (
              <li key={h.day} className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  <span className="block text-white">{h.day}</span>
                  <span className="text-white/60">{h.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/50 sm:flex-row sm:px-8">
          <p>© 2026 Ginecológica. Todos los derechos reservados.</p>
          <p>Guadalajara, Jalisco, México</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp({ href = waLink() }: { href?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="group fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition hover:scale-110"
    >
      <span aria-hidden className="absolute inset-0 animate-ripple rounded-full bg-[#25d366]" />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="pointer-events-none absolute right-16 hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-plum-800 opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        ¿Agendamos tu cita?
      </span>
    </a>
  );
}
