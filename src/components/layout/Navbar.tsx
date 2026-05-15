"use client";

import { NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const shellClass = scrolled
    ? "border-b border-border/70 bg-background/78 shadow-[var(--shadow-soft)] backdrop-blur-xl"
    : "border-b border-transparent bg-background/30 backdrop-blur-md";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${shellClass}`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="#inicio" className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-foreground">
          <span className="relative flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-accent via-sky-400 to-cyan-400 text-xs font-bold text-white shadow-[var(--shadow-glow)]">
            IP
            <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/20" />
          </span>
          <span className="flex flex-col leading-none">
            <span>Ignacio Pisera</span>
            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">Web Developer</span>
          </span>
        </Link>

        <nav className="hidden items-center rounded-full border border-border/70 bg-card/70 p-1 shadow-sm backdrop-blur-md md:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-muted transition hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:opacity-95"
          >
            Hablar por WhatsApp
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-card/70 text-foreground shadow-sm backdrop-blur-md transition hover:border-accent/35"
            aria-expanded={open}
            aria-label={open ? "Cerrar menu" : "Abrir menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/70 bg-background/92 px-4 pb-4 pt-3 backdrop-blur-xl md:hidden">
          <nav className="grid gap-2" aria-label="Principal mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-border/70 bg-card/70 px-4 py-3 text-sm font-medium text-foreground transition hover:border-accent/30"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background shadow-[var(--shadow-soft)]"
            >
              Contactar ahora
            </Link>
          </nav>
        </div>
      ) : null}
    </motion.header>
  );
}
