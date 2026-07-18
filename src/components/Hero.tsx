"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BrandMark } from "./Brand";
import { brand } from "@/lib/brand";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "42%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.08, reduceMotion ? 1.08 : 1.22]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "28%"]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 0.75],
    [1, 0.85, reduceMotion ? 0.85 : 0],
  );
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.94]);
  const floatY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "-18%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center"
      aria-label="Welcome"
    >
      <motion.div
        className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
        style={{ y: mediaY, scale: mediaScale }}
      >
        <Image
          src="/hero.jpg"
          alt="Happy dog being affectionately petted"
          fill
          priority
          className="object-cover object-[72%_center] sm:object-[68%_center] md:object-center"
          sizes="100vw"
        />
      </motion.div>

      <div
        className="absolute inset-0 bg-gradient-to-r from-primary-deep/85 via-primary-deep/50 to-primary-deep/10 md:via-primary-deep/40 md:to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-deep/75 via-transparent to-primary-deep/20 md:from-primary-deep/45"
        aria-hidden
      />

      {!reduceMotion && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-16 top-1/4 h-56 w-56 rounded-full bg-sky/30 blur-3xl"
            style={{ y: floatY }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-10 bottom-1/3 h-48 w-48 rounded-full bg-primary/25 blur-3xl"
            style={{ y: mediaY }}
          />
        </>
      )}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-32 will-change-transform md:px-8 md:pb-0 md:pt-20"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-4 flex items-center gap-3"
        >
          <BrandMark className="h-10 w-10 brightness-0 invert" />
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-soft">
            {brand.slogan}
          </p>
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-3 text-4xl drop-shadow-sm sm:text-5xl md:text-7xl lg:text-8xl"
        >
          <span className="text-primary">pet</span>
          <span className="text-sky-soft"> care</span>
        </motion.p>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl text-xl font-semibold leading-snug text-white sm:text-2xl md:text-3xl"
        >
          Because they are not just pets,{" "}
          <span className="font-script text-2xl text-sky-soft sm:text-3xl md:text-4xl">
            they are family.
          </span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-base leading-relaxed text-white/90 md:text-lg"
        >
          Safe, loving, home-like care for dogs and cats — with playtime, companionship, and
          trusted vet support.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-sky px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,100,140,0.35)] transition-colors hover:bg-accent-deep"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Contact us today
          </a>
          <a
            href="#features"
            className="focus-ring rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            Why families choose us
          </a>
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-6 text-sm font-semibold text-sky-soft/90"
        >
          {brand.languages}
        </motion.p>
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        style={{ opacity: contentOpacity }}
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-8 w-5 rounded-full border-2 border-white/50 p-1">
          <div className="mx-auto h-1.5 w-1 rounded-full bg-white/80" />
        </div>
      </motion.div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.92.52 3.72 1.44 5.28L2 22l4.99-1.55a9.86 9.86 0 0 0 5.05 1.36h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.24-1.94 1.32-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.62.48.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.29.29-.12.57.17.28.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.28.39-.24.65-.14.26.1 1.66.78 1.95.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z" />
    </svg>
  );
}
