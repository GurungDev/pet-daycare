"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrandMark, BrandWordmark } from "./Brand";
import { brand } from "@/lib/brand";

const links = [
  { href: "#about", label: "About" },
  { href: "#features", label: "Why Us" },
  { href: "#day", label: "A Day Here" },
  { href: "#moments", label: "Moments" },
  { href: "#visit", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-surface/90 shadow-[0_1px_0_var(--border)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="focus-ring flex items-center gap-2">
          <BrandMark className={`h-8 w-8 ${scrolled ? "" : "brightness-0 invert"}`} />
          <BrandWordmark
            size="sm"
            className={scrolled ? "" : "[&_.text-primary]:text-white [&_.text-sky]:text-sky-soft"}
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`focus-ring text-sm font-semibold transition-colors ${
                scrolled
                  ? "text-muted-foreground hover:text-primary-deep"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={brand.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`focus-ring rounded-full px-4 py-2.5 text-sm font-bold transition-colors md:px-5 ${
            scrolled
              ? "bg-sky text-white hover:bg-accent-deep"
              : "bg-white text-accent-deep hover:bg-sky-soft"
          }`}
        >
          Contact us
        </a>
      </div>
    </motion.header>
  );
}
