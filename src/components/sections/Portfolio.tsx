"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { portfolioProjects } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative border-b border-border/60 bg-card/24 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Casos seleccionados</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Proyectos pensados para verse bien, comunicar mejor y rendir mas.
          </h2>
          <p className="mt-5 text-pretty text-muted sm:text-lg">
            Cada caso combina diseno, estructura y desarrollo para resolver un objetivo concreto. La idea no es solo
            que se vea lindo: es que tenga sentido, orden y resultado.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {portfolioProjects.map((project, index) => {
            const isFeatured = index === 0;

            return (
              <FadeIn key={project.title} delay={index * 0.06} className={isFeatured ? "lg:col-span-2" : ""}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 340, damping: 24 }}
                  className="group relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/62 shadow-[var(--shadow-soft)] backdrop-blur-xl"
                >
                  <div className={`relative overflow-hidden ${isFeatured ? "aspect-[16/9]" : "aspect-[16/11]"}`}>
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={isFeatured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                      loading="lazy"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/24 to-transparent opacity-90" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-4">
                        <span className="rounded-full border border-white/15 bg-background/55 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/85 backdrop-blur-xl">
                          {isFeatured ? "Proyecto destacado" : "Caso"}
                        </span>
                        <ArrowUpRight className="size-4 text-white/72" />
                      </div>

                      <h3 className={`mt-4 font-semibold tracking-tight text-white ${isFeatured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                        {project.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/72">{project.description}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/88 backdrop-blur-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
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
