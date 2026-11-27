import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Facts, Headline, Kicker, Steps } from "@/components/sections";
import { MythSlider } from "@/components/carousels";
import { Container } from "@/components/ui";
import { IconCheck } from "@/components/icons";
import img from "@/assets/photos/phone-call-laptop.jpg";

export const metadata: Metadata = {
  title: "How it works | Sage Education Consultancy",
  description:
    "A free 15-minute call, a shortlist of three or four real routes, then introductions to providers and help with the application.",
  alternates: { canonical: "/how-it-works" },
};

const detail = [
  {
    title: "On the call",
    lead: "Free, about 15 minutes, by phone.",
    points: [
      "What you studied, and when.",
      "What you'd like to do next, even if you're not sure yet.",
      "What's in the way: money, time, work, family or confidence.",
    ],
  },
  {
    title: "Your shortlist",
    lead: "Three or four real routes, not forty.",
    points: [
      "Entry requirements for each, in plain English.",
      "What it costs, and how student finance works if you're eligible.",
      "Deadlines and start dates, so nothing catches you out.",
    ],
  },
  {
    title: "Introductions",
    lead: "To providers we work with.",
    points: [
      "We introduce you to the provider running the course.",
      "We help you with the application.",
      "The provider makes the admissions decision. We never promise a place.",
    ],
  },
];

export default function Page() {
  return (
    <PageShell
      crumb="How it works"
      line1="How it"
      line2="works."
      intro="A proper chat, a shortlist, then introductions. No hard sell, no long forms, and nothing for you to pay."
      image={img}
      imageAlt="A man talking through his options with an adviser"
      focus="75% 35%"
    >
      <div className="h-6" />
      <Steps showLink={false} />

      <section aria-labelledby="detail-heading" className="py-20 sm:py-28">
        <Container>
          <div className="text-center">
            <Kicker>In detail</Kicker>
            <Headline id="detail-heading" line1="What happens" line2="at each step." className="mt-3" />
          </div>
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 lg:grid-cols-3">
            {detail.map((d, i) => (
              <article key={d.title} className="card card-hover p-7 sm:p-8">
                <p className="text-xs font-medium tracking-[0.14em] text-char/45">STEP 0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-normal text-mid">{d.title}</h3>
                <p className="mt-1 text-char/65">{d.lead}</p>
                <ul className="mt-6 space-y-3">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 text-char/80">
                      <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-5 grid max-w-6xl gap-5 md:grid-cols-2">
            <div className="glass lift rounded-2xl p-7">
              <h3 className="text-xl font-normal text-mid">Under 18?</h3>
              <p className="mt-1 text-char/70">We&rsquo;ll invite a parent or carer onto the call, so everyone hears the same thing.</p>
            </div>
            <div className="glass lift rounded-2xl p-7">
              <h3 className="text-xl font-normal text-mid">Changed your mind?</h3>
              <p className="mt-1 text-char/70">
                Reply STOP to any text, or tell us on the phone. We stop straight away, across every channel.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <MythSlider />
      <Facts />
    </PageShell>
  );
}
