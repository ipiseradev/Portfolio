import { EMAIL, NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card/35">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm font-semibold tracking-tight">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-accent via-sky-400 to-cyan-400 text-xs font-bold text-white shadow-[var(--shadow-glow)]">
              IP
            </span>
            <span className="flex flex-col leading-none">
              <span>Ignacio Pisera</span>
              <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">Desarrollo web</span>
            </span>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted">
            Landing pages, sitios, ecommerce, automatizaciones y sistemas con foco en claridad, rendimiento y buena
            experiencia de uso.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:opacity-95"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </Link>
            <Link
              href={`mailto:${EMAIL}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border/70 bg-background/70 px-5 text-sm font-semibold text-foreground transition hover:border-accent/35 hover:bg-accent/5"
            >
              <Mail className="size-4" />
              {EMAIL}
            </Link>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">Secciones</p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-foreground">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">Forma de trabajo</p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <p>Brief claro y objetivos definidos.</p>
              <p>Diseno, desarrollo y ajustes con criterio.</p>
              <p>Entrega prolija, rapida y lista para escalar.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Ignacio Pisera. Todos los derechos reservados.</p>
          <p>Hecho con Next.js, Tailwind CSS y Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
