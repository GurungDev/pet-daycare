"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { features } from "@/lib/brand";

const icons = {
  paw: (
    <path
      d="M8 10c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm6 0c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm4 4c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm-8 0c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm2.5 2.5c-1.5 0-2.7 1.4-2.2 2.8.4 1.1 1.5 1.7 2.2 1.7s1.8-.6 2.2-1.7c.5-1.4-.7-2.8-2.2-2.8z"
      fill="currentColor"
    />
  ),
  home: (
    <path
      d="M4 11.5L12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  ),
  heart: (
    <path
      d="M12 20s-7-4.4-7-9.2C5 7.5 7.2 5.5 9.6 5.5c1.4 0 2.6.7 3.4 1.8.8-1.1 2-1.8 3.4-1.8 2.4 0 4.6 2 4.6 5.3C21 15.6 12 20 12 20z"
      fill="currentColor"
    />
  ),
  shield: (
    <path
      d="M12 3l7 3v5.5c0 4.4-2.9 8.4-7 9.5-4.1-1.1-7-5.1-7-9.5V6l7-3zm-1.2 11.7l5.5-5.5-1.4-1.4-4.1 4.1-1.9-1.9-1.4 1.4 3.3 3.3z"
      fill="currentColor"
    />
  ),
  play: (
    <path
      d="M8 6.5v11l9-5.5-9-5.5zM12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"
      fill="currentColor"
    />
  ),
  cross: (
    <path
      d="M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5V4z"
      fill="currentColor"
    />
  ),
};

export function Features() {
  return (
    <section id="features" className="bg-white/60 px-5 pt-24 pb-0 backdrop-blur-sm md:px-8 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Why us</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-3 max-w-2xl text-4xl leading-tight text-primary-deep md:text-5xl">
            Everything your pet needs to feel at home
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">
            The same promises from our care family — love, safety, activity, and trusted support.
          </p>
        </Reveal>

        <Stagger className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <article className="flex gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${
                    feature.tone === "blue" ? "bg-sky" : "bg-primary"
                  }`}
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6">
                    {icons[feature.icon]}
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-extrabold uppercase tracking-wide text-primary-deep">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Reveal delay={0.1} className="flex justify-center py-0">
        <figure className="mx-auto flex w-full max-w-3xl justify-center px-5 md:px-8">
          <Image
            src="/girl-cat-dog.png"
            alt="Girl dancing with a golden puppy and tabby kitten"
            width={1000}
            height={500}
            className="mx-auto block h-auto w-full"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </figure>
      </Reveal>
    </section>
  );
}
