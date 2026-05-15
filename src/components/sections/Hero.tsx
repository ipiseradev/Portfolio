"use client";

import { WHATSAPP_URL } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const EASE_CURVE = [0.22, 1, 0.36, 1];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_CURVE },
  },
};

const highlights = [
  "Landing pages con foco en conversion",
  "Sistemas claros y escalables",
  "Automatizaciones que ahorran tiempo",
] as const;

const metrics = [
  { value: "+30", label: "proyectos entregados" },
  { value: "24h", label: "respuesta habitual" },
  { value: "End to End", label: "vision de producto" },
] as const;

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border/60 pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-1/4 top-8 h-[420px] w-[420px] rounded-full bg-accent/16 blur-[120px]" />

        <div className="absolute -right-1/4 bottom-0 h-[360px] w-[360px] rounded-full bg-cyan-400/12 blur-[120px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-16 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-md"
          >
            <Sparkles className="size-3.5 text-accent" />
            Disponible para nuevos proyectos freelance y colaboraciones
            puntuales.
          </motion.div>

          <motion.div variants={item} className="space-y-5">
            <h1 className="max-w-[13ch] text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              ¿Quién soy?
            </h1>

            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-700 sm:text-lg">
              <p>
                Soy Ignacio, un Desarrollador Full Stack en Pleno Crecimiento,
                especializado en crear experiencias digitales atractivas y
                funcionales.
              </p>

              <p>
                Con una pasión por el diseño y la tecnología, me esfuerzo por
                entregar soluciones que no solo se vean bien, sino que también
                funcionen de manera eficiente y escalable.
              </p>
            </div>
          </motion.div>

          <motion.div variants={item} className="grid gap-3 sm:grid-cols-3">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-4xl border border-border/70 bg-card/75 px-4 py-4 hover:bg-white active:scale-[-0.05] text-sm text-foreground shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <BadgeCheck className="mb-3 size-4 text-accent" />

                <p className="leading-relaxed">{highlight}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background shadow-[var(--shadow-soft)] shadow-black/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            >
              Empezar un proyecto

              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="#portfolio"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border/80 bg-card/60 px-6 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-300 hover:border-accent/40 hover:bg-accent/5 hover:shadow-lg"
            >
              Ver casos reales
            </Link>
          </motion.div>

          <motion.dl
            variants={item}
            className="grid gap-4 border-t border-border/70 pt-10 sm:grid-cols-3"
          >
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-1xl border border-border/62 bg-card/61 px-1 py-1 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <dt className="text-xs uppercase tracking-wide text-zinc-500">
                  {metric.label}
                </dt>

                <dd className="mt-3 text-2xl font-bold tracking-tight text-foreground">
                  {metric.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.14,
            ease: EASE_CURVE,
          }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="glass relative overflow-hidden rounded-[2rem] p-[1px] shadow-[var(--shadow-soft)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-gradient-to-br from-card via-background to-card">
              <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-red-400/90" />

                  <span className="size-2.5 rounded-full bg-amber-400/90" />

                  <span className="size-2.5 rounded-full bg-emerald-400/90" />
                </div>

                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  Ignacio Pisera
                </span>

                <span className="w-10" />
              </div>

              <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                <Image
                  src="/hero-profile.png"
                  alt="Ignacio Pisera trabajando en su escritorio"
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />

                <div className="pointer-events-none absolute inset--1 bg-gradient-to-t from-background/65 via-background/1 to-transparent" />

                <div className="pointer-events-none absolute inset-0 bg-0/0" />

                 <div className="absolute left-1 top-1 rounded-2xl border border-white/20 bg-white/15 p-2 shadow- 3xl backdrop-blur-2l">
                  <p className="mt--2 text-sm leading-relaxed text-zinc-900">
                    Stack de mayor uso
                  </p>

                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-50">
                    Next.js, JavaScript, Prisma, PostgreSQL, Vercel
                  </p>
                </div>

                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-black/20 bg-black/5 p-4 shadow-2xl backdrop-blur-2l">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-50">
                    Enfoque
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-zinc-900 bg-black/10 p-1 rounded">
                    Diseño, desarrollo y performance alineados para que tu
                    presencia digital se vea seria y funcione mejor.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-5 -top-5 hidden h-24 w-24 rounded-[1.75rem] border border-dashed border-accent/25 lg:block" />

          <div className="pointer-events-none absolute -bottom-8 -left-8 hidden h-24 w-36 rotate-6 rounded-full bg-gradient-to-r from-accent/22 to-cyan-400/18 blur-2xl lg:block" />
        </motion.div>
      </div>
    </section>
  );
}