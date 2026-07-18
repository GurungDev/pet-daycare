"use client";

import { Reveal } from "./Reveal";
import { ParallaxImage } from "./ParallaxImage";

const moments = [
  {
    src: "/playing-dog-morning.jpg",
    alt: "Merle dog jumping to catch an orange frisbee outdoors",
    title: "Morning play",
    caption: "Matched groups, soft grass, big smiles.",
    label: "01",
    imgClassName: "object-[center_40%]",
    strength: 44,
  },
  {
    src: "/happy-dog.jpg",
    alt: "Happy golden dog sitting outdoors looking up",
    title: "Walks & friends",
    caption: "Fresh air, new sniff spots, happy hellos.",
    label: "02",
    imgClassName: "object-[center_30%]",
    strength: 32,
  },
  {
    src: "/washing-dog.jpg",
    alt: "Small dog being gently washed during grooming",
    title: "Gentle care",
    caption: "Clean, calm, and handled with kindness.",
    label: "03",
    imgClassName: "object-center",
    strength: 36,
  },
];

function MomentCaption({
  label,
  title,
  caption,
  accent = "primary",
}: {
  label: string;
  title: string;
  caption: string;
  accent?: "primary" | "sky";
}) {
  return (
    <figcaption className="mt-4 flex gap-3 px-1 md:mt-5 md:gap-4">
      <span
        className={`font-display text-2xl leading-none md:text-3xl ${
          accent === "sky" ? "text-sky/45" : "text-primary/40"
        }`}
        aria-hidden
      >
        {label}
      </span>
      <div>
        <p className="font-display text-xl text-primary-deep md:text-2xl lg:text-3xl">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
          {caption}
        </p>
      </div>
    </figcaption>
  );
}

export function VideoMoments() {
  const [featured, second, third] = moments;

  return (
    <section id="moments" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 15% 20%, rgba(0,160,227,0.12), transparent 55%), radial-gradient(ellipse 60% 45% at 90% 80%, rgba(124,179,66,0.14), transparent 50%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-xl">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Moments</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-3 text-4xl leading-tight text-primary-deep md:text-5xl">
                A peek into the day
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="max-w-sm md:pb-1">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Play, walks, and gentle care — real moments from a day with us.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8 lg:gap-10">
          <Reveal className="group md:col-span-7" delay={0.1}>
            <figure>
              <ParallaxImage
                src={featured.src}
                alt={featured.alt}
                className="aspect-[4/5] rounded-[1.75rem] md:aspect-[5/6] md:rounded-[2rem]"
                imgClassName={featured.imgClassName}
                sizes="(max-width: 768px) 100vw, 58vw"
                strength={featured.strength}
                zoom={1.14}
              />
              <MomentCaption
                label={featured.label}
                title={featured.title}
                caption={featured.caption}
              />
            </figure>
          </Reveal>

          <div className="flex flex-col gap-10 md:col-span-5 md:gap-8 md:pt-10 lg:pt-16">
            <Reveal className="group" delay={0.18}>
              <figure>
                <ParallaxImage
                  src={second.src}
                  alt={second.alt}
                  className="aspect-[5/4] rounded-[1.5rem] md:rounded-[1.75rem]"
                  imgClassName={second.imgClassName}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  strength={second.strength}
                  zoom={1.14}
                />
                <MomentCaption
                  label={second.label}
                  title={second.title}
                  caption={second.caption}
                  accent="sky"
                />
              </figure>
            </Reveal>

            <Reveal className="group" delay={0.26}>
              <figure>
                <ParallaxImage
                  src={third.src}
                  alt={third.alt}
                  className="aspect-[5/4] rounded-[1.5rem] md:rounded-[1.75rem]"
                  imgClassName={third.imgClassName}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  strength={third.strength}
                  zoom={1.14}
                />
                <MomentCaption
                  label={third.label}
                  title={third.title}
                  caption={third.caption}
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
