"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { testimonials } from "@/lib/data";
import { motion } from "framer-motion";
import Image from "next/image";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonios" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Testimonios</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Confianza, orden y resultado en proyectos reales.
          </h2>
          <p className="mt-5 text-pretty text-muted sm:text-lg">
            Estas devoluciones resumen lo que intento sostener en cada trabajo: buena comunicacion, criterio visual,
            claridad en la ejecucion y una entrega prolija de principio a fin.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.07}>
              <motion.figure
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="relative flex h-full flex-col overflow-hidden rounded-[1.9rem] border border-border/70 bg-gradient-to-b from-card/90 to-background/45 p-7 shadow-[var(--shadow-soft)] backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <Quote className="size-8 text-accent/35" aria-hidden />
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-foreground/88">
                  <span aria-hidden>&ldquo;</span>
                  {testimonial.quote}
                  <span aria-hidden>&rdquo;</span>
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-3 border-t border-border/60 pt-6">
                  <div className="relative size-12 overflow-hidden rounded-full ring-2 ring-accent/20">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.imageAlt}
                      fill
                      sizes="48px"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold tracking-tight">{testimonial.name}</p>
                    <p className="text-xs text-muted">
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
