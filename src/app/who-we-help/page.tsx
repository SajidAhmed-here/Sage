import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Headline, Kicker } from "@/components/sections";
import { MythSlider } from "@/components/carousels";
import { Container } from "@/components/ui";
import { IconCheck } from "@/components/icons";
import { audiences, site } from "@/lib/site";
import img from "@/assets/photos/pages/who-banner.jpg";

export const metadata: Metadata = {
  title: "Who we help | Sage Education Consultancy",
  description:
    "College leavers, career changers, people new to the UK, and the parents and carers supporting them. Free, independent guidance on the next step in education.",
  alternates: { canonical: "/who-we-help" },
};

const helpWith: Record<string, string[]> = {
  "College leavers": [
    "What your options actually are after college.",
    "Foundation year degrees, HNDs and top-up degrees, side by side.",
    "Entry requirements, costs and deadlines, explained simply.",
  ],
  "Career changers": [
    "Mature entry, and what providers look for.",
    "Degrees with a foundation year if you don't have the standard A-levels.",
    "Courses on evenings or set days, so study fits around work.",
  ],
  "New to the UK": [
    "How UK study and qualifications work.",
    "How student finance works, and the eligibility rules.",
    "What to expect when applying, step by step.",
  ],
  "Parents & carers": [
    "Who Sage is, and that we're independent.",
    "What's free: the call and the guidance.",
    "How we're paid, plainly.",
  ],
};

export default function Page() {
  return (
    <PageShell
      crumb="Who we help"
      line1="Who we"
      line2="help."
      intro="Four very different starting points. One first step: a free, 15-minute chat about what's next."
      image={img}
      imageAlt="A group of friends taking a selfie on a rooftop"
      focus="50% 40%"
    >
      {/* The photo carousel lives on the home page only, so no photo repeats here. */}
      <section aria-labelledby="help-heading" className="py-20 sm:py-28">
        <Container>
          <div className="text-center">
            <Kicker>What we help with</Kicker>
            <Headline id="help-heading" line1="Support for every" line2="starting point." className="mt-3" />
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            {audiences.map((a) => (
              <article key={a.who} className="card card-hover p-7 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-char/45">{a.detail}</p>
                <h3 className="mt-1 text-2xl font-normal text-mid">{a.who}</h3>
                <ul className="mt-5 space-y-3">
                  {helpWith[a.who].map((p) => (
                    <li key={p} className="flex gap-3 text-char/80">
                      <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                      {p}
                    </li>
                  ))}
                </ul>
                {a.who === "Parents & carers" && (
                  <p className="mt-5 rounded-xl bg-mist p-4 text-sm text-char/75">{site.howWereFunded}</p>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <MythSlider />
    </PageShell>
  );
}
