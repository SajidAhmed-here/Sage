import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CitiesGrid, Facts, Headline, Kicker, Routes } from "@/components/sections";
import { Container } from "@/components/ui";
import { CourseFinder } from "@/components/CourseFinder";
import { IconBriefcase, IconClock, IconUsers } from "@/components/icons";
import img from "@/assets/photos/pages/courses-banner.jpg";

export const metadata: Metadata = {
  title: "Courses and routes | Sage Education Consultancy",
  description:
    "Degrees with a foundation year, HNDs, foundation degrees, top-up degrees and master's courses, with providers in London, Manchester, Birmingham, Leeds, Nottingham, Newcastle and more.",
  alternates: { canonical: "/courses" },
};

const patterns = [
  { icon: <IconClock className="h-5 w-5" />, title: "Evenings", text: "Some courses run in the evening, so you can keep your day job." },
  { icon: <IconBriefcase className="h-5 w-5" />, title: "Set days", text: "Some courses are timetabled on set days each week, so you can plan work around them." },
  { icon: <IconUsers className="h-5 w-5" />, title: "Daytime", text: "Traditional daytime study, for those who can commit to it." },
];

export default function Page() {
  return (
    <PageShell
      crumb="Courses"
      line1="Routes,"
      line2="not promises."
      intro="We don't run courses. We help you choose one with the providers we work with, and explain entry requirements, costs and deadlines before you apply."
      image={img}
      imageAlt="Students working in a busy library reading room"
      focus="50% 40%"
    >
      <CourseFinder />
      <Routes />

      <section aria-labelledby="patterns-heading" className="pb-20 sm:pb-28">
        <Container>
          <div className="text-center">
            <Kicker>Study patterns</Kicker>
            <Headline id="patterns-heading" line1="Study that fits" line2="around your life." className="mt-3" />
          </div>
          <ul className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
            {patterns.map((p) => (
              <li key={p.title} className="card card-hover p-7">
                <span className="text-brass">{p.icon}</span>
                <h3 className="mt-4 text-2xl font-normal text-mid">{p.title}</h3>
                <p className="mt-2 text-char/70">{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-char/55">Evening and day timetables on selected courses.</p>
        </Container>
      </section>

      <CitiesGrid />
      <Facts />
    </PageShell>
  );
}
