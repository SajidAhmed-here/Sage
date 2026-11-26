"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Container } from "./ui";
import { Headline, Kicker } from "./sections";
import { audiences, myths } from "@/lib/site";

import imgCollege from "@/assets/photos/hero-students-walking.jpg";
import imgCareer from "@/assets/photos/career-changer.jpg";
import imgLondon from "@/assets/photos/london-trafalgar.jpg";
import imgFamily from "@/assets/photos/parent-daughter.jpg";
import imgReturning from "@/assets/photos/older-reader.jpg";

function Arrow({ dir, onClick, label }: { dir: "prev" | "next"; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white text-forest transition-colors hover:border-deep hover:bg-deep hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Who we help: horizontal photo carousel (scroll-snap)                 */
/* ------------------------------------------------------------------ */

const people: { who: string; detail: string; quote: string; weSay: string; src: StaticImageData; alt: string; focus: string }[] = [
  ...audiences.map((a) => {
    const photo: Record<string, [StaticImageData, string, string]> = {
      "College leavers": [imgCollege, "Young people walking together on a city street", "50% 40%"],
      "Career changers": [imgCareer, "A man studying at a laptop in the evening", "50% 30%"],
      "New to the UK": [imgLondon, "A man with a backpack on the steps at Trafalgar Square, London", "80% 50%"],
      "Parents & carers": [imgFamily, "A mother and daughter talking at the kitchen table", "55% 40%"],
    };
    const [src, alt, focus] = photo[a.who];
    return { who: a.who, detail: a.detail, quote: a.quote, weSay: a.weSay, src, alt, focus };
  }),
  {
    who: "Returning to education",
    detail: "30s, 40s and beyond",
    quote: "Is it too late for me?",
    weSay: "There's no upper age limit.",
    src: imgReturning,
    alt: "An older woman reading through papers",
    focus: "70% 40%",
  },
];

export function PeopleCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="people-heading" className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Who we help</Kicker>
            <Headline id="people-heading" line1="Everyone starts" line2="somewhere different." className="mt-3" />
          </div>
          <div className="flex gap-2">
            <Arrow dir="prev" label="Previous" onClick={() => scroll(-1)} />
            <Arrow dir="next" label="Next" onClick={() => scroll(1)} />
          </div>
        </div>
      </Container>

      <ul
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:px-8 xl:px-[max(2rem,calc((100vw-1200px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
        aria-label="People we help"
      >
        {people.map((p) => (
          <li key={p.who} className="group relative aspect-[3/4] w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-3xl">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              placeholder="blur"
              sizes="340px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: p.focus }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.14em] text-white/70">{p.detail}</p>
              <h3 className="mt-1 text-2xl font-normal">{p.who}</h3>
              <p className="mt-2 font-serif text-[15px] italic text-white/85">&ldquo;{p.quote}&rdquo;</p>
              <p className="glass mt-4 rounded-full px-4 py-2 text-sm text-forest">{p.weSay}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Myths: quote-style slider                                           */
/* ------------------------------------------------------------------ */

export function MythSlider() {
  const [i, setI] = useState(0);
  const n = myths.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const m = myths[i];

  return (
    <section aria-labelledby="myths-heading" className="relative isolate overflow-hidden bg-mist py-20 sm:py-28">
      <div className="glow left-[-6%] bottom-0 h-[320px] w-[320px] bg-white" />
      <Container className="text-center">
        <Kicker>Honest answers</Kicker>
        <Headline id="myths-heading" line1="What people worry about" line2="before they call." className="mt-3" />

        <div className="mx-auto mt-12 flex max-w-4xl items-center gap-4 sm:gap-8">
          <Arrow dir="prev" label="Previous question" onClick={() => go(-1)} />
          <figure className="flex-1" aria-live="polite">
            <blockquote>
              <p className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-light leading-snug text-forest">&ldquo;{m.myth}&rdquo;</p>
            </blockquote>
            <figcaption className="mx-auto mt-5 max-w-[52ch] text-lg text-char/70">{m.fact}</figcaption>
          </figure>
          <Arrow dir="next" label="Next question" onClick={() => go(1)} />
        </div>

        <div className="mt-8 flex justify-center gap-2" aria-hidden="true">
          {myths.map((x, k) => (
            <span key={x.myth} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-deep" : "w-1.5 bg-deep/25"}`} />
          ))}
        </div>
      </Container>
    </section>
  );
}
