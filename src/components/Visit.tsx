"use client";

import { Reveal } from "./Reveal";
import { brand } from "@/lib/brand";

export function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(61,184,232,0.22), transparent 70%), radial-gradient(ellipse 50% 40% at 80% 20%, rgba(247,168,192,0.16), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="glass mx-auto rounded-[2rem] px-6 py-12 sm:px-10 md:px-14 md:py-16">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky">Contact</p>
            <h2 className="font-display mt-3 text-4xl leading-tight text-primary-deep md:text-6xl">
              Contact us today
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Message us on WhatsApp to learn more, book a visit, or ask about care for your dog or
              cat. We&apos;re happy to help in English or German.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-3 rounded-full bg-sky px-8 py-4 text-base font-bold text-white transition-colors hover:bg-accent-deep"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                  <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.92.52 3.72 1.44 5.28L2 22l4.99-1.55a9.86 9.86 0 0 0 5.05 1.36h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.24-1.94 1.32-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.62.48.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.29.29-.12.57.17.28.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.28.39-.24.65-.14.26.1 1.66.78 1.95.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z" />
                </svg>
                WhatsApp {brand.phoneDisplay}
              </a>
              <a
                href={`tel:${brand.phoneTel}`}
                className="focus-ring text-2xl font-extrabold tracking-tight text-primary-deep transition-colors hover:text-sky md:text-3xl"
              >
                {brand.phoneDisplay}
              </a>
            </div>

            <p className="mt-10 text-base font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <span className="text-foreground">We speak </span>
              <span className="text-sky">English</span>
              <span className="text-foreground"> & </span>
              <span className="text-primary">German</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
