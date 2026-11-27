import { cities, site } from "./site";

export type Faq = { id: string; q: string; a: string };

/**
 * Every answer here is a claim. Brand Book 06B: if we can't prove it today,
 * we don't say it. No guarantees, no ratings, no visa/CAS promises.
 */
export const faqs: Faq[] = [
  {
    id: "free",
    q: "Is the call really free?",
    a: "Yes. The first call is free, takes about 15 minutes, and there's no obligation to do anything afterwards.",
  },
  
  {
    id: "guarantee",
    q: "Can you guarantee me a place?",
    a: "No, and nobody honest can. Providers make every admissions decision. We give you honest guidance and help with the application, not promised places, grades or money.",
  },
  {
    id: "who",
    q: "Are you a college, a university or UCAS?",
    a: "No. Sage is independent. We're not a college, a university, UCAS or a government careers service, and we're not part of anyone's school or college.",
  },
  {
    id: "age",
    q: "Am I too old?",
    a: "There's no upper age limit. Plenty of people start a degree in their 30s, 40s and beyond.",
  },
  {
    id: "a-levels",
    q: "I don't have A-levels. Is that the end of it?",
    a: "No. Foundation years and Access courses exist for exactly this, and some routes look at experience too. Entry without formal qualifications may be available on selected courses.",
  },
  {
    id: "cost",
    q: "I can't afford it.",
    a: "Eligible UK students can get a tuition fee loan, repaid only above an earnings threshold. We'll explain how it works for you before you apply for anything. Source: Student Finance England.",
  },
  {
    id: "work",
    q: "I work full-time. Can I still study?",
    a: "Some courses run on evenings or set days. We'll show you which.",
  },
  {
    id: "where",
    q: "Where are the courses?",
    a: `We work with providers running courses in ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}. Availability varies by city and start date. The first call is by phone, wherever you are.`,
  },
  {
    id: "new-to-uk",
    q: "I'm new to the UK and don't know how the system works.",
    a: "That's one of the most common calls we get. We'll explain UK study and student finance in plain English, including whether you're likely to be eligible.",
  },
  {
    id: "parents",
    q: "Can a parent or carer join the call?",
    a: "Yes. If you're under 18, we'll invite a parent or carer onto the call.",
  },
  {
    id: "privacy",
    q: "How did you get my details, and what happens to them?",
    a: `We only text or email people who enquired with Sage directly. If we got your details another way, we'll tell you where from within a month. You can opt out at any time by replying STOP or emailing ${site.email}, and we'll stop across every channel straight away.`,
  },
];
