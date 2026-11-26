"use client";

import { useCallback, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { bookHref } from "@/lib/nav";
import { cities, cityCountWord, site } from "@/lib/site";

import imgWalking from "@/assets/photos/hero-students-walking.jpg";
import imgMature from "@/assets/photos/hero-mature-learner.jpg";
import imgNotes from "@/assets/photos/hero-taking-notes.jpg";
import imgParent from "@/assets/photos/hero-parent-laptop.jpg";
import imgCity from "@/assets/photos/hero-manchester.jpg";

/* The active slide's progress ring is a CSS animation and doubles as the
   timer: when it ends, the next slide shows. Reduced motion = no autoplay. */
const SLIDE_MS = 7000;

type Slide = {
  /** First word(s), top-left, in brass. */
  a: string;
  /** Second word(s), bottom-right, in white. */
  b: string;
  sub: string;
  image: StaticImageData;
  alt: string;
  focus: string;
};

const slides: Slide[] = [
  {
    a: "Your next",
    b: "step.",
    sub: "Free, independent guidance on what comes next in education.",
    image: imgWalking,
    alt: "A group of young people walking and laughing together on a city street",
    focus: "50% 45%",
  },
  {
    a: "Any",
    b: "age.",
    sub: "There's no upper age limit. Plenty of people start a degree in their 30s, 40s and beyond.",
    image: imgMature,
    alt: "A woman in glasses studying at a laptop and taking notes",
    focus: "45% 30%",
  },
  {
    a: "Another",
    b: "way in.",
    sub: "No A-levels? Degrees with a foundation year are designed for exactly this.",
    image: imgNotes,
    alt: "A student writing notes beside a laptop",
    focus: "45% 30%",
  },
  {
    a: "Around",
    b: "your life.",
    sub: "Some courses run on evenings or set days. We'll show you which.",
    image: imgParent,
    alt: "A parent typing at a desk while their child draws beside them",
    focus: "50% 72%",
  },
  {
    a: cityCountWord,
    b: "cities.",
    sub: `${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`,
    image: imgCity,
    alt: "Aerial view of the Manchester skyline",
    focus: "50% 50%",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);

  const count = slides.length;
  const paused = userPaused || hovered || focused;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section aria-roledescription="carousel" aria-label="Introducing Sage" className="relative px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className="relative isolate h-[min(82svh,760px)] min-h-[560px] overflow-hidden rounded-[28px] bg-forest text-white"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div aria-live={paused ? "polite" : "off"}>
          {slides.map((s, i) => {
            const active = i === index;
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.b}
                id={`hero-slide-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                data-active={active}
                inert={!active}
                className="hero-slide absolute inset-0"
              >
                <div className="absolute inset-0 -z-10 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    priority={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    placeholder="blur"
                    sizes="100vw"
                    className="hero-media object-cover"
                    style={{ objectPosition: s.focus }}
                  />
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest/35" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-forest/70 via-transparent to-forest/30" />

                {/* Staggered two-word headline */}
                <div className="mx-auto flex h-full max-w-[1200px] flex-col justify-center px-6 pb-24 sm:px-12">
                  <Heading className="font-semibold leading-[0.92] tracking-[-0.045em]">
                    <span className="hero-word-a block text-[clamp(3.25rem,10.5vw,9.5rem)] text-brass">{s.a}</span>
                    <span className="hero-word-b block text-right text-[clamp(3.25rem,10.5vw,9.5rem)] text-white">
                      {s.b}
                    </span>
                  </Heading>
                  <p className="hero-sub mt-6 max-w-[34ch] text-base text-white/90 sm:-mt-[clamp(3.5rem,8vw,7.5rem)] sm:text-lg">
                    {s.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom bar inside the card: CTA left, counter and controls right. */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 px-5 pb-5 sm:px-8 sm:pb-7">
          <Link href={bookHref} className="btn btn-brass whitespace-nowrap px-5 sm:px-6">
            Book a free call <span aria-hidden="true" className="arrow hidden sm:inline">→</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <p className="hidden text-sm tabular-nums text-white/85 sm:block" aria-hidden="true">
              <span className="font-semibold text-white">{pad(index + 1)}</span> / {pad(count)}
            </p>
            <span className="relative hidden h-[2px] w-24 overflow-hidden rounded-full bg-white/30 sm:block" aria-hidden="true">
              <span
                key={`run-${index}`}
                className="slide-progress absolute inset-0 bg-white"
                style={{ ["--slide-ms" as string]: `${SLIDE_MS}ms` }}
                data-run="true"
                data-paused={paused}
                onAnimationEnd={() => go(index + 1)}
              />
            </span>
            <RoundButton label="Previous slide" onClick={() => go(index - 1)}>
              <path d="M15 6l-6 6 6 6" />
            </RoundButton>
            <RoundButton label={userPaused ? "Play slides" : "Pause slides"} onClick={() => setUserPaused((p) => !p)} pressed={userPaused}>
              {userPaused ? <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" /> : <path d="M9 6v12M15 6v12" />}
            </RoundButton>
            <RoundButton label="Next slide" onClick={() => go(index + 1)}>
              <path d="M9 6l6 6-6 6" />
            </RoundButton>
          </div>
        </div>
      </div>

      {/* Strip under the card, as in the reference: handle left, scroll cue right. */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-6 px-3 py-5 sm:justify-between text-sm text-char/60 sm:px-8">
        <p className="hidden sm:block">{site.social}</p>
        <a href="#discover" className="inline-flex items-center gap-2 uppercase tracking-[0.14em] hover:text-forest">
          Scroll to learn more
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}

function RoundButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-forest"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}
