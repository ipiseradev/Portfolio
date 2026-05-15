"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { services } from "@/lib/data";
import { motion } from "framer-motion";

const serviceIncludes = [
  "Arquitectura clara, performance y base lista para crecer.",
  "Mensaje, estructura y velocidad pensados para convertir.",
  "Catalogo, checkout y gestion simple del negocio.",
  "Conexiones entre herramientas para ahorrar tiempo.",
  "Paneles y procesos internos con lectura rapida.",
  "Asistentes utiles conectados a necesidades reales.",
] as const;

export function Services() {
  return (
    <section id="servicios" className="relative border-b border-border/60 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Servicios</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Soluciones digitales con criterio de producto y ejecucion prolija.
          </h2>
          <p className="mt-5 text-pretty text-muted sm:text-lg">
            Desde una landing para captar clientes hasta sistemas y automatizaciones mas complejas, el objetivo es
            siempre el mismo: que la experiencia se vea bien, funcione mejor y tenga una base clara para crecer.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const includes = serviceIncludes[index] ?? serviceIncludes[0];

            return (
              <FadeIn key={service.title} delay={index * 0.05}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-border/70 bg-card/70 p-6 shadow-[var(--shadow-soft)] backdrop-blur-xl"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,oklch(0.62_0.18_252_/_0.1),transparent_40%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-border/70 bg-background/80 text-accent shadow-inner">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>

                  <div className="relative mt-6 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
                  <p className="relative mt-4 text-sm leading-relaxed text-foreground/85">{includes}</p>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
