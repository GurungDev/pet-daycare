"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const moments = [
  {
    time: "7:30",
    title: "Gentle arrivals",
    text: "Slow hellos, sniff walks, and settling into favorite spots before the day opens up.",
  },
  {
    time: "10:00",
    title: "Play & enrichment",
    text: "Matched play groups, puzzle toys, and outdoor stretches under watchful eyes.",
  },
  {
    time: "13:00",
    title: "Quiet hours",
    text: "Dimmed rooms, soft bedding, and rest time so big feelings can settle.",
  },
  {
    time: "16:30",
    title: "Happy pickups",
    text: "A quick day note, a wag or purr, and a pet who’s tired in the best way.",
  },
];

export function DayAtNest() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 40%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="day"
      ref={ref}
      className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-sky/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">A day here</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-3 max-w-2xl text-4xl leading-tight text-primary-deep md:text-5xl">
            A rhythm that feels natural
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            Not a packed schedule — a calm flow of play, rest, and connection.
          </p>
        </Reveal>

        <div className="relative mt-16 md:mt-20">
          <div
            className="absolute left-[1.15rem] top-3 bottom-3 w-px bg-border md:left-1/2 md:-translate-x-px"
            aria-hidden
          />
          {!reduceMotion && (
            <motion.div
              className="absolute left-[1.15rem] top-3 w-px origin-top bg-primary md:left-1/2 md:-translate-x-px"
              style={{ scaleY: lineScale, height: "calc(100% - 1.5rem)" }}
              aria-hidden
            />
          )}

          <ol className="space-y-12 md:space-y-16">
            {moments.map((moment, index) => {
              const isLeft = index % 2 === 0;
              return (
                <Reveal
                  key={moment.time}
                  as="li"
                  delay={index * 0.05}
                  className={`relative grid gap-4 pl-12 md:grid-cols-2 md:gap-16 md:pl-0 ${
                    isLeft ? "" : "md:text-right"
                  }`}
                >
                  <div
                    className={`absolute left-0 top-1.5 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-surface bg-primary text-xs font-bold text-white shadow-sm md:left-1/2 md:-translate-x-1/2`}
                    aria-hidden
                  >
                    {index + 1}
                  </div>

                  <div className={isLeft ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}>
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent-deep">
                      {moment.time}
                    </p>
                    <h3 className="font-display mt-2 text-2xl text-primary-deep md:text-3xl">
                      {moment.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
                      {moment.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
