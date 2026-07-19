"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";

const quotes = [
  {
    name: "Maya R.",
    pet: "with Maple the beagle",
    text: "Drop-off used to be stressful. Now Maple trots in like family — and I get the sweetest midday updates.",
  },
  {
    name: "Jordan & Lee",
    pet: "with Miso the cat",
    text: "We were nervous about leaving our cat. The home-like care is calm, and Miso comes home soft and settled.",
  },
  {
    name: "Priya S.",
    pet: "with Bear the mutt",
    text: "Loving staff, real attention, and peace of mind. Bear plays hard, naps hard, and we always feel connected.",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-primary-deep px-5 py-24 text-white md:px-8 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 10% 20%, rgba(61,184,232,0.25), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 80%, rgba(247,168,192,0.18), transparent 50%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky">Families</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-3 max-w-xl text-4xl leading-tight md:text-5xl">
            Soft landings, happy returns
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {quotes.map((quote) => (
            <StaggerItem key={quote.name}>
              <blockquote>
                <p className="text-lg leading-relaxed text-white/90">&ldquo;{quote.text}&rdquo;</p>
                <footer className="mt-6">
                  <p className="font-bold text-sky">{quote.name}</p>
                  <p className="mt-1 text-sm text-sky-soft/80">{quote.pet}</p>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
