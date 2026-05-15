"use client";

import { WHATSAPP_URL } from "@/lib/constants";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

const nextSteps = [
  "Me contas en que estas trabajando.",
  "Te respondo con enfoque, tiempos y alcance estimado.",
  "Definimos el camino mas claro para avanzar.",
] as const;

export function FinalCTA() {
  return (
    <section id="contacto" className="relative pb-24 pt-6 sm:pb-28 lg:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2.2rem] border border-border/70 bg-gradient-to-br from-card/92 via-background/68 to-card/84 p-[1px] shadow-[var(--shadow-soft)]">
            <div className="relative overflow-hidden rounded-[calc(2.2rem-1px)] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/22 blur-3xl" />
              <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-cyan-400/18 blur-3xl" />

              <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Contacto</p>
                  <h2 className="mt-4 max-w-[14ch] text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                    Si ya tenes una idea, el siguiente paso puede ser muy simple.
                  </h2>
                  <p className="mt-5 max-w-xl text-pretty text-muted sm:text-lg">
                    Contame que queres construir y te respondo con una mirada clara sobre el proyecto, el alcance y
                    los proximos pasos. Sin vueltas, sin humo y con criterio real.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-7 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
                      >
                        <MessageCircle className="size-[18px]" />
                        Escribime por WhatsApp
                      </Link>
                    </motion.div>

                    <Link
                      href="#portfolio"
                      className="inline-flex h-12 items-center gap-2 rounded-full border border-border/80 bg-background/65 px-6 text-sm font-semibold text-foreground backdrop-blur-md transition hover:border-accent/35"
                    >
                      Ver trabajos
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>

                  <p className="mt-6 text-xs text-muted">Tiempo de respuesta habitual: menos de 24 horas habiles.</p>
                </div>

                <div className="rounded-[1.8rem] border border-border/70 bg-background/55 p-6 backdrop-blur-xl">
                  <p className="text-sm font-semibold tracking-tight">Como suele ser el primer contacto</p>
                  <div className="mt-5 grid gap-4">
                    {nextSteps.map((step, index) => (
                      <div key={step} className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card/60 px-4 py-4">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/12 text-sm font-semibold text-accent">
                          {index + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-muted">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
