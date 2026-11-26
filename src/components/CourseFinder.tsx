"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Container } from "./ui";
import { Headline, Kicker } from "./sections";
import { IconPin } from "./icons";
import { courseCities, courses, entryNote, levels, subjects, type LevelId } from "@/lib/courses";
import { bookHref } from "@/lib/nav";

/* Split "BSc (Hons) Psychology…" into the award and the subject name, so the
   award can sit quietly above the title. */
const AWARD = /^(BSc \(Hons\)|BA \(Hons\)|LLB \(Hons\)|MSc|FdA|FdSc|HND in)\s+/;
function splitTitle(title: string) {
  const m = title.match(AWARD);
  if (!m) return { award: "", name: title };
  return { award: m[1] === "HND in" ? "HND" : m[1], name: title.slice(m[0].length) };
}

const selectCls =
  "h-11 w-full appearance-none rounded-full border border-line bg-white pl-4 pr-10 text-sm text-char focus:border-deep focus:outline-none focus:ring-2 focus:ring-deep/20";

export function CourseFinder() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LevelId | "all">("all");
  const [city, setCity] = useState("all");
  const [subject, setSubject] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter(
      (c) =>
        (level === "all" || c.level === level) &&
        (city === "all" || (city === "Online" ? c.online : c.cities.includes(city))) &&
        (subject === "all" || c.subject === subject) &&
        (!q || c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q)),
    );
  }, [query, level, city, subject]);

  const groups = levels
    .map((l) => ({ ...l, items: filtered.filter((c) => c.level === l.id) }))
    .filter((g) => g.items.length > 0);

  const reset = () => {
    setQuery("");
    setLevel("all");
    setCity("all");
    setSubject("all");
  };
  const filtersOn = query || level !== "all" || city !== "all" || subject !== "all";

  return (
    <section id="course-list" aria-labelledby="finder-heading" className="relative isolate scroll-mt-24 py-20 sm:py-24">
      <div className="glow left-[-8%] top-24 h-[380px] w-[380px] bg-pale" />
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Course listing</Kicker>
            <Headline id="finder-heading" line1={`${courses.length} courses,`} line2={`${courseCities.length} cities.`} className="mt-3" />
          </div>
          <p className="max-w-[46ch] text-char/65">
            Courses with the providers we work with. Filter by level, city or subject, then ask us about any of them.
          </p>
        </div>

        {/* Filters */}
        <div className="glass mt-10 rounded-3xl p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
            <label className="relative block">
              <span className="sr-only">Search courses</span>
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-char/45" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search, e.g. psychology, computing, law"
                className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-4 text-sm text-char placeholder:text-char/45 focus:border-deep focus:outline-none focus:ring-2 focus:ring-deep/20"
              />
            </label>
            <label className="relative block">
              <span className="sr-only">City</span>
              <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
                <option value="all">All cities</option>
                {courseCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Online">Online</option>
              </select>
              <Chevron />
            </label>
            <label className="relative block">
              <span className="sr-only">Subject</span>
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className={selectCls}>
                <option value="all">All subjects</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <Chevron />
            </label>
          </div>

          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Level">
            {[{ id: "all" as const, short: "All levels" }, ...levels].map((l) => {
              const on = level === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setLevel(l.id)}
                  className={`min-h-9 rounded-full px-4 text-sm transition-colors ${
                    on ? "bg-deep text-white" : "border border-line bg-white text-char/75 hover:border-deep hover:text-forest"
                  }`}
                >
                  {l.short}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-sm text-char/60" aria-live="polite">
          Showing {filtered.length} of {courses.length} courses
          {filtersOn && (
            <>
              {" · "}
              <button type="button" onClick={reset} className="font-medium text-deep underline underline-offset-4 hover:text-forest">
                Clear filters
              </button>
            </>
          )}
        </p>

        {/* Results */}
        {groups.length === 0 ? (
          <div className="card mt-6 p-10 text-center">
            <p className="text-lg text-forest">No courses match those filters.</p>
            <p className="mt-1 text-char/65">Try another city or subject, or ask us. We may know of other options.</p>
            <div className="mt-6 flex justify-center gap-3">
              <button type="button" onClick={reset} className="btn btn-pill-outline">
                Clear filters
              </button>
              <Link href={bookHref} className="btn btn-deep">
                Ask us
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-14">
            {groups.map((g) => (
              <div key={g.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                  <h3 className="text-2xl font-light text-forest">
                    {g.label} <span className="text-char/40">({g.items.length})</span>
                  </h3>
                  <p className="text-sm text-char/60">{g.blurb}</p>
                </div>
                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                  {g.items.map((c) => {
                    const { award, name } = splitTitle(c.title);
                    return (
                      <li key={c.id} className="card card-hover flex flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          {award && <span className="text-xs font-semibold tracking-wide text-mid">{award}</span>}
                          {c.isNew && (
                            <span className="rounded-full bg-brass/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#8a6224]">
                              New
                            </span>
                          )}
                          {c.online && (
                            <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-deep">
                              Online, part-time
                            </span>
                          )}
                        </div>
                        <h4 className="mt-1.5 text-lg font-normal leading-snug text-forest">{name}</h4>
                        <p className="mt-1 text-sm text-char/55">{c.subject}</p>
                        <div className="mt-4 flex flex-1 items-end justify-between gap-4">
                          <p className="flex items-start gap-1.5 text-sm text-char/70">
                            <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                            <span>{c.cities.length ? c.cities.join(" · ") : "Online"}{c.cities.length > 0 && c.online ? " · Online" : ""}</span>
                          </p>
                          <Link
                            href={bookHref}
                            className="shrink-0 text-sm font-medium text-deep underline decoration-deep/30 underline-offset-4 hover:text-forest hover:decoration-forest"
                            aria-label={`Ask about ${c.title}`}
                          >
                            Ask about this
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}

        <p className="mt-12 rounded-2xl bg-mist p-5 text-sm text-char/70">{entryNote}</p>
      </Container>
    </section>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-char/50" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
