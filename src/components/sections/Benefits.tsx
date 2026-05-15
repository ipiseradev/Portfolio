"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { benefits } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight, Gauge, LayoutGrid, LineChart, Puzzle, Zap } from "lucide-react";

const icons = [Gauge, LayoutGrid, LineChart, Puzzle, Zap] as const;

const quickStats = [
  { value: "<2s", label: "tiempo de carga objetivo" },
  { value: "SEO", label: "estructura tecnica limpia" },
  { value: "100%", label: "experiencia responsive" },
] as const;

const valuePoints = [
  "Claridad visual para transmitir confianza mas rapido.",
  "Base ordenada para sumar funciones sin desarmar todo.",
  "Experiencia consistente en mobile, desktop y contacto.",
] as const;

export function Benefits() {
  return (
    <section
      id="beneficios"
      className="relative overflow-hidden border-b border-border/60 bg-[#08101d] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_30%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.1),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:86px_86px] opacity-15" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-sky-300">Beneficios</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Una base visual y tecnica que hace ver mejor a tu negocio.
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-white/65 sm:text-lg">
            Esta seccion resume lo que termina marcando la diferencia en el resultado final: claridad, velocidad,
            escalabilidad y una experiencia mucho mas prolija.
          </p>
        </FadeIn>

        <FadeIn delay={0.06} className="mt-12">
          <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/20">
                  <ArrowUpRight className="size-5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Lo que gana tu marca</p>
                  <p className="text-sm text-white/55">Mas confianza, mejor lectura y una presencia digital mas solida.</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {quickStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
                    <p className="text-xl font-semibold tracking-tight text-white">{stat.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/45">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 rounded-[1.6rem] border border-sky-400/10 bg-sky-400/[0.04] p-5">
              {valuePoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.8)]" />
                  <p className="text-sm leading-relaxed text-white/62">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = icons[index] ?? Zap;

            return (
              <FadeIn key={benefit.title} delay={0.1 + index * 0.06}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_38%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-sky-400/10 bg-sky-400/10 text-sky-300">
                      <Icon className="size-5" strokeWidth={1.7} />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/28">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-xl font-semibold tracking-tight text-white">{benefit.title}</h3>
                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-white/60">{benefit.description}</p>

                  <div className="relative mt-6 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.8)]" />
                    <span className="text-xs uppercase tracking-[0.2em] text-sky-300">Impacto real</span>
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
