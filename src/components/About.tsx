"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";
import { brand } from "@/lib/brand";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <div className="soft-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          className="relative aspect-square overflow-hidden bg-white/35 shadow-[0_12px_40px_rgba(61,139,46,0.1)] backdrop-blur-xl md:aspect-[5/6]"
          style={{ borderRadius: "30% 70% 58% 42% / 52% 49% 51% 48% " }}
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/dog-cat.png"
            alt="Golden puppy and tabby kitten playing together in a sunny garden"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </motion.div>
        

        <div className="lg:pl-4">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky">
              {brand.slogan}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-4xl leading-tight text-primary-deep md:text-5xl">
              More than care,{" "}
              <span className="font-script text-sky md:text-6xl">we build bonds.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              At pet care, every dog and cat is treated like family. We offer a comfortable,
              clean, home-like space filled with love, play, and personal attention — so you can
              leave with peace of mind.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              From gentle arrivals to happy pickups, our caring staff keeps pets safe, active, and
              connected — including trusted vet support when it matters.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
