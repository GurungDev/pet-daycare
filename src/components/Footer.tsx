import type { ReactNode } from "react";
import { BrandMark, BrandWordmark } from "./Brand";
import { brand } from "@/lib/brand";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#features", label: "Why Us" },
  { href: "#day", label: "A Day Here" },
  { href: "#moments", label: "Moments" },
  { href: "#visit", label: "Contact" },
];

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-sky hover:bg-sky"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-primary-deep text-white">
      <div
        className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-sky/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-primary/30 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a href="#top" className="focus-ring inline-flex items-center gap-3">
              <BrandMark className="h-11 w-11 brightness-0 invert" />
              <BrandWordmark
                size="lg"
                className="[&_.text-primary]:text-primary [&_.text-sky]:text-sky-soft"
              />
            </a>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-sky-soft/90">
              {brand.tagline} Family environment care for dogs and cats — with love, safety, and
              real attention.
            </p>
            <p className="mt-4 text-sm font-semibold text-white/80">{brand.languages}</p>
            <div className="mt-6 flex gap-3">
              <SocialIcon href={brand.whatsapp} label="Message pet care on WhatsApp">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.92.52 3.72 1.44 5.28L2 22l4.99-1.55a9.86 9.86 0 0 0 5.05 1.36h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.24-1.94 1.32-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.62.48.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.29.29-.12.57.17.28.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.28.39-.24.65-.14.26.1 1.66.78 1.95.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z" />
                </svg>
              </SocialIcon>
              <SocialIcon href={`tel:${brand.phoneTel}`} label="Call pet care">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                  <path
                    d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13.5l4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.7 2 2 0 0 1 6.5 4z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Explore</p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-ring text-sky-soft/90 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Get in touch</p>
            <div className="mt-4 space-y-3 text-sky-soft/90">
              <p className="text-2xl font-extrabold tracking-tight text-white">
                <a
                  href={brand.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring transition-colors hover:text-sky-soft"
                >
                  {brand.phoneDisplay}
                </a>
              </p>
              <p>WhatsApp preferred for quick replies</p>
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-2 inline-flex rounded-full bg-sky px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-deep"
              >
                Contact us today
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-sky-soft/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} pet care. They are family.</p>
          <p className="sm:text-right">{brand.languages}</p>
        </div>
      </div>
    </footer>
  );
}
