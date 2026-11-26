import Image from "next/image";
import Link from "next/link";
import { Container, IconBadge } from "./ui";
import {
  IconBook,
  IconBriefcase,
  IconCap,
  IconChat,
  IconCheck,
  IconLayers,
  IconList,
  IconPin,
  IconRoute,
  IconShield,
} from "./icons";
import { cities, cityCountWord, routes, site, steps, tuitionClaim, whatWeAreNot } from "@/lib/site";
import { bookHref } from "@/lib/nav";
import { courses } from "@/lib/courses";

import imgCall from "@/assets/photos/phone-call-smile.jpg";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

/** Two-tone heading: plain first line, accent second line. */
export function Headline({
  as: Tag = "h2",
  line1,
  line2,
  id,
  className = "",
}: {
  as?: "h1" | "h2";
  line1: string;
  line2: string;
  id?: string;
  className?: string;
}) {
  return (
    <Tag id={id} className={`headline text-[clamp(2.1rem,4.6vw,3.6rem)] ${className}`}>
      {line1}
      <br />
      <em>{line2}</em>
    </Tag>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-char/55">{children}</p>;
}

/** The logo's three rounded bars, floating, as decoration. */
export function FloatingBars({ className = "", rotate = -18 }: { className?: string; rotate?: number }) {
  return (
    <div
      aria-hidden="true"
      className={`float pointer-events-none absolute ${className}`}
      style={{ ["--r" as string]: `${rotate}deg` }}
    >
      <svg viewBox="0 0 60 94" className="h-full w-full drop-shadow-[0_20px_30px_rgba(18,48,42,0.25)]">
        <defs>
          <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c8570" />
            <stop offset="1" stopColor="#2f4a3c" />
          </linearGradient>
        </defs>
        <g fill="url(#bar)">
          <rect x="0" y="64" width="15" height="30" rx="7.5" />
          <rect x="22.5" y="44" width="15" height="50" rx="7.5" />
          <rect x="45" y="24" width="15" height="70" rx="7.5" />
        </g>
        <circle cx="52.5" cy="8.25" r="8.25" fill="#c6913e" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Discover: intro in a glass panel, then the city marquee             */
/* ------------------------------------------------------------------ */

export function Discover() {
  return (
    <section id="discover" aria-labelledby="discover-heading" className="relative isolate overflow-hidden pt-16 pb-10 sm:pt-24">
      <div className="glow left-[-10%] top-10 h-[420px] w-[420px] bg-pale" />
      <div className="glow right-[-8%] top-40 h-[360px] w-[360px] bg-brass/25" />
      <Container>
        <div className="relative">
          <FloatingBars className="-top-10 right-2 hidden h-36 w-24 md:block lg:right-16" rotate={14} />
          <div className="glass rounded-3xl px-7 py-10 sm:px-12 sm:py-14">
            <Headline id="discover-heading" line1="Discover a world of" line2="options after college." />
          </div>
          <FloatingBars className="-bottom-12 left-6 hidden h-24 w-16 md:block" rotate={-24} />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div />
          <p className="max-w-[44ch] text-lg text-char/75">
            {site.oneLiner} The first call is free and takes about 15 minutes.
          </p>
        </div>
      </Container>

      <div className="mt-16">
        <Container>
          <Kicker>Courses with partner providers in</Kicker>
        </Container>
        <div className="marquee mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track flex w-max gap-14 pr-14">
            {[...cities, ...cities].map((c, i) => (
              <li
                key={`${c}-${i}`}
                aria-hidden={i >= cities.length ? true : undefined}
                className="flex items-center gap-3 whitespace-nowrap text-2xl font-light text-char/45"
              >
                <IconPin className="h-5 w-5 text-brass" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Split: text left, photo right with a floating "prompt" pill          */
/* ------------------------------------------------------------------ */

export function Split() {
  return (
    <section aria-labelledby="split-heading" className="py-20 sm:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Kicker>Honest guidance</Kicker>
          <Headline id="split-heading" line1="Clear options for" line2="every starting point." className="mt-3" />
          <p className="mt-6 max-w-[46ch] text-lg text-char/75">
            College leavers, career changers, people new to the UK, and the parents and carers supporting them.
            Tell us where you are, and we&rsquo;ll show you the routes that fit.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href={bookHref} className="btn btn-deep">
              Book a free call
            </Link>
            <Link href="/who-we-help" className="btn btn-pill-outline">
              Who we help
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
            <Image
              src={imgCall}
              alt="A woman smiling while talking on the phone at home"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              style={{ objectPosition: "55% 35%" }}
            />
          </div>
          <div className="glass absolute inset-x-4 bottom-5 flex items-center gap-3 rounded-full py-2 pl-5 pr-2 sm:inset-x-8">
            <p className="flex-1 truncate text-sm text-char/80">
              &ldquo;I&rsquo;m 34 and never did A-levels. Is it too late?&rdquo;
            </p>
            <span className="shrink-0 rounded-full bg-deep px-4 py-2 text-sm font-medium text-white">It&rsquo;s not.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Steps: staggered cards                                              */
/* ------------------------------------------------------------------ */

const stepIcons = [<IconChat key="c" />, <IconList key="l" />, <IconRoute key="r" />];

export function Steps({ showLink = true }: { showLink?: boolean }) {
  return (
    <section aria-labelledby="steps-heading" className="relative isolate overflow-hidden bg-mist py-20 sm:py-28">
      <div className="glow right-[-10%] top-1/3 h-[380px] w-[380px] bg-white" />
      <Container>
        <div className="text-center">
          <Kicker>How it works</Kicker>
          <Headline id="steps-heading" line1="Three steps." line2="Nothing to pay." className="mt-3" />
        </div>
        <ol className="mx-auto mt-14 max-w-4xl space-y-5">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`glass relative flex max-w-[520px] items-start gap-5 rounded-2xl p-6 sm:p-7 ${
                i % 2 === 1 ? "ml-auto" : i === 2 ? "sm:ml-[12%]" : ""
              }`}
            >
              <IconBadge>{stepIcons[i]}</IconBadge>
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-char/45">STEP {s.n}</p>
                <h3 className="mt-1 text-xl font-normal text-mid">{s.title}</h3>
                <p className="mt-1.5 text-char/70">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        {showLink && (
          <div className="mt-12 text-center">
            <Link href="/how-it-works" className="btn btn-pill-outline">
              See how it works
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Routes: 2 x 2 cards                                                 */
/* ------------------------------------------------------------------ */

const routeIcons: Record<string, React.ReactNode> = {
  foundation: <IconLayers className="h-5 w-5" />,
  hnd: <IconBriefcase className="h-5 w-5" />,
  topup: <IconBook className="h-5 w-5" />,
  masters: <IconCap className="h-5 w-5" />,
};

export function Routes({ showLink = true }: { showLink?: boolean }) {
  return (
    <section aria-labelledby="routes-heading" className="py-20 sm:py-28">
      <Container>
        <div className="text-center">
          <Kicker>Courses</Kicker>
          <Headline id="routes-heading" line1="Four levels" line2="of study." className="mt-3" />
        </div>
        <ul className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
          {routes.map((r) => (
            <li key={r.id} className="card card-hover p-7 sm:p-8">
              <span className="text-brass">{routeIcons[r.id]}</span>
              <h3 className="mt-4 text-2xl font-normal text-mid">{r.name}</h3>
              <p className="mt-2 text-char/70">{r.what}</p>
              <p className="mt-4 flex gap-2 text-sm text-char/60">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-deep" />
                {r.suits}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-char/55">
          Entry without formal qualifications may be available on selected courses.
        </p>
        {showLink && (
          <div className="mt-8 text-center">
            <Link href="/courses#course-list" className="btn btn-deep">
              See all {courses.length} courses
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cities grid (Courses page)                                          */
/* ------------------------------------------------------------------ */

export function CitiesGrid() {
  return (
    <section id="cities" aria-labelledby="cities-heading" className="relative isolate scroll-mt-24 overflow-hidden bg-mist py-20 sm:py-28">
      <div className="glow right-[-8%] top-10 h-[340px] w-[340px] bg-white" />
      <Container>
        <div className="text-center">
          <Kicker>Locations</Kicker>
          <Headline id="cities-heading" line1={`${cityCountWord} cities`} line2="across England." className="mt-3" />
          <p className="mx-auto mt-5 max-w-[52ch] text-char/70">
            We work with providers running courses in these cities. Availability varies by city and start date.
          </p>
        </div>
        <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {cities.map((c) => (
            <li key={c} className="glass flex items-center gap-2.5 rounded-full px-5 py-3 text-lg font-light text-forest">
              <IconPin className="h-5 w-5 text-brass" />
              {c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Plain facts: £0, how we're paid, independence                       */
/* ------------------------------------------------------------------ */

export function Facts() {
  return (
    <section aria-labelledby="facts-heading" className="py-20 sm:py-24">
      <Container>
        <div className="text-center">
          <Kicker>Plain answers</Kicker>
          <Headline id="facts-heading" line1="Is it legit?" line2="What does it cost?" className="mt-3" />
        </div>
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
          <div className="card p-7">
            <p className="text-6xl font-light tracking-tight text-forest">{tuitionClaim.figure}</p>
            <p className="mt-3 font-medium text-forest">{tuitionClaim.label}</p>
            <p className="mt-2 text-sm text-char/60">
              {tuitionClaim.condition} {tuitionClaim.source}.
            </p>
          </div>
          <div className="card p-7">
            <p className="text-6xl font-light tracking-tight text-forest">Free</p>
            <p className="mt-3 font-medium text-forest">To you, always</p>
            <p className="mt-2 text-sm text-char/60">{site.howWereFunded}</p>
          </div>
          <div className="card p-7">
            <IconShield className="h-12 w-12 text-mid" />
            <p className="mt-4 font-medium text-forest">Independent</p>
            <ul className="mt-2 space-y-1.5 text-sm text-char/60">
              {whatWeAreNot.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

export function ClosingCTA() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="glow left-1/2 top-1/2 h-[360px] w-[560px] -translate-x-1/2 -translate-y-1/2 bg-pale" />
      <Container className="text-center">
        <Headline line1="Not sure what's next?" line2="Talk it through. Free." />
        <div className="mt-8 flex justify-center">
          <Link href={bookHref} className="btn btn-brass px-8">
            Book a free call
          </Link>
        </div>
        <p className="mt-4 text-sm text-char/55">
          Or call <a href={site.phoneHref} className="font-medium text-forest hover:underline">{site.phone}</a>
        </p>
      </Container>
    </section>
  );
}

