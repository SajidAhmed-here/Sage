/**
 * Course listing from the partner course guide.
 *
 * Provider names are deliberately NOT stored here (this file ships to the
 * browser). Each provider is a neutral key, mapped only to the cities where
 * it teaches. A course's cities are the union of its providers' cities.
 */

const providerCities = {
  p1: ["London", "Birmingham", "Leeds", "Manchester"],
  p2: ["London", "Birmingham", "Manchester", "Leeds", "Nottingham", "Newcastle"],
  p3: ["Manchester", "Derby", "Newcastle", "Sunderland", "Luton"],
  p4: ["London", "Leeds", "Bristol", "Nottingham"],
} as const;

type Provider = keyof typeof providerCities;

export const levels = [
  {
    id: "foundation-year",
    label: "Degrees with a foundation year",
    short: "Foundation year",
    blurb: "An extra first year for students without the standard A-level entry requirements.",
  },
  {
    id: "hnd",
    label: "HNDs",
    short: "HND",
    blurb: "Higher National Diplomas: practical, career-focused higher education qualifications.",
  },
  {
    id: "foundation-degree",
    label: "Foundation degrees",
    short: "Foundation degree",
    blurb: "FdA and FdSc qualifications that can later be topped up to a full honours degree.",
  },
  {
    id: "top-up",
    label: "Top-up degrees",
    short: "Top-up",
    blurb: "A final year that turns an HND or foundation degree into a full honours degree.",
  },
  {
    id: "undergraduate",
    label: "Undergraduate degrees",
    short: "Degree",
    blurb: "Honours degrees with direct entry.",
  },
  {
    id: "masters",
    label: "Master's degrees",
    short: "Master's",
    blurb: "Postgraduate study on campus, with some courses available online and part-time.",
  },
] as const;

export type LevelId = (typeof levels)[number]["id"];

export const subjects = [
  "Business and management",
  "Accounting and finance",
  "Computing and technology",
  "Health and social care",
  "Psychology and counselling",
  "Law and criminology",
  "Marketing",
  "Tourism, hospitality and events",
  "Construction and project management",
  "Fashion",
] as const;

export type Subject = (typeof subjects)[number];

type Raw = {
  title: string;
  level: LevelId;
  subject: Subject;
  providers: Provider[];
  online?: boolean;
  isNew?: boolean;
};

const raw: Raw[] = [
  // Degrees with a foundation year
  { title: "BSc (Hons) Business and Tourism Management with Foundation", level: "foundation-year", subject: "Tourism, hospitality and events", providers: ["p1"] },
  { title: "BSc (Hons) Accounting and Financial Management with Foundation", level: "foundation-year", subject: "Accounting and finance", providers: ["p1"] },
  { title: "BSc (Hons) Construction Management with Foundation", level: "foundation-year", subject: "Construction and project management", providers: ["p1"] },
  { title: "BSc (Hons) Health, Wellbeing and Social Care with Foundation Year", level: "foundation-year", subject: "Health and social care", providers: ["p1"] },
  { title: "BA (Hons) Global Business and Entrepreneurship with Foundation Year", level: "foundation-year", subject: "Business and management", providers: ["p1"] },
  { title: "BA (Hons) Global Business with Foundation", level: "foundation-year", subject: "Business and management", providers: ["p1"] },
  { title: "BSc (Hons) Project Management with Integrated Foundation Year", level: "foundation-year", subject: "Construction and project management", providers: ["p1"] },
  { title: "BSc (Hons) Applied Business Psychology with Integrated Foundation Year", level: "foundation-year", subject: "Psychology and counselling", providers: ["p1"] },
  { title: "BSc (Hons) Computing with Integrated Foundation Year", level: "foundation-year", subject: "Computing and technology", providers: ["p1"] },
  { title: "BSc (Hons) Psychology with Counselling with Integrated Foundation Year", level: "foundation-year", subject: "Psychology and counselling", providers: ["p1"] },
  { title: "BA (Hons) Business Management with Foundation Year", level: "foundation-year", subject: "Business and management", providers: ["p2", "p3"] },
  { title: "BSc (Hons) Business Management with Foundation Year", level: "foundation-year", subject: "Business and management", providers: ["p4"] },
  { title: "BSc (Hons) Accounting and Finance with Foundation Year", level: "foundation-year", subject: "Accounting and finance", providers: ["p2"] },
  { title: "BSc (Hons) Project Management with Foundation Year", level: "foundation-year", subject: "Construction and project management", providers: ["p2"] },
  { title: "BSc (Hons) Digital Marketing with Foundation Year", level: "foundation-year", subject: "Marketing", providers: ["p2"] },
  { title: "BA (Hons) Digital Marketing Management with Foundation Year", level: "foundation-year", subject: "Marketing", providers: ["p3"] },
  { title: "BSc (Hons) Computing with Foundation Year", level: "foundation-year", subject: "Computing and technology", providers: ["p2"] },
  { title: "BSc (Hons) Computer Science with Foundation Year", level: "foundation-year", subject: "Computing and technology", providers: ["p4"] },
  { title: "BSc (Hons) Health and Care Management with Foundation Year", level: "foundation-year", subject: "Health and social care", providers: ["p2"] },
  { title: "BSc (Hons) Health and Social Care with Foundation Year", level: "foundation-year", subject: "Health and social care", providers: ["p3"] },
  { title: "BSc (Hons) International Hospitality and Tourism Management with Foundation Year", level: "foundation-year", subject: "Tourism, hospitality and events", providers: ["p2"] },
  { title: "BA (Hons) Event Management with Foundation Year", level: "foundation-year", subject: "Tourism, hospitality and events", providers: ["p3"] },
  { title: "BSc (Hons) Fashion Management and Strategy with Foundation Year", level: "foundation-year", subject: "Fashion", providers: ["p3"] },
  { title: "LLB (Hons) Law with Foundation Year", level: "foundation-year", subject: "Law and criminology", providers: ["p2", "p4"] },
  { title: "BA (Hons) Criminology and Psychology with Foundation Year", level: "foundation-year", subject: "Law and criminology", providers: ["p2"] },
  { title: "BSc (Hons) Psychology with Criminology with Foundation Year", level: "foundation-year", subject: "Law and criminology", providers: ["p4"] },
  { title: "BSc (Hons) Criminology and Policing with Foundation Year", level: "foundation-year", subject: "Law and criminology", providers: ["p4"] },
  { title: "BSc (Hons) Psychology with Foundation Year", level: "foundation-year", subject: "Psychology and counselling", providers: ["p2", "p3", "p4"] },
  { title: "BSc (Hons) Psychology with Counselling with Foundation Year", level: "foundation-year", subject: "Psychology and counselling", providers: ["p2"] },

  // HNDs
  { title: "HND in Business", level: "hnd", subject: "Business and management", providers: ["p1"] },
  { title: "HND in Digital Technologies (Cyber Security)", level: "hnd", subject: "Computing and technology", providers: ["p1"] },
  { title: "HND in Healthcare Practice (Healthcare Management)", level: "hnd", subject: "Health and social care", providers: ["p1"] },
  { title: "HND in Construction Management (Design and Build Technician)", level: "hnd", subject: "Construction and project management", providers: ["p1"] },

  // Foundation degrees
  { title: "FdA Business and Innovation", level: "foundation-degree", subject: "Business and management", providers: ["p2"] },
  { title: "FdSc Computing and Digital Futures", level: "foundation-degree", subject: "Computing and technology", providers: ["p2"] },
  { title: "FdSc Health and Care Management (2 years)", level: "foundation-degree", subject: "Health and social care", providers: ["p2"] },

  // Top-up degrees
  { title: "BA (Hons) Business Management (Top-Up)", level: "top-up", subject: "Business and management", providers: ["p2"] },
  { title: "BSc (Hons) Business Management (Top-Up)", level: "top-up", subject: "Business and management", providers: ["p4"] },
  { title: "BSc (Hons) Health and Care Management (Top-Up)", level: "top-up", subject: "Health and social care", providers: ["p2"] },
  { title: "BSc (Hons) Computing (Top-Up)", level: "top-up", subject: "Computing and technology", providers: ["p2"] },

  // Undergraduate, direct entry
  { title: "BA (Hons) Business Management", level: "undergraduate", subject: "Business and management", providers: ["p3"] },
  { title: "BA (Hons) Digital Marketing Management", level: "undergraduate", subject: "Marketing", providers: ["p3"] },
  { title: "Public Health", level: "undergraduate", subject: "Health and social care", providers: ["p3"], isNew: true },

  // Master's
  { title: "MSc Global Business", level: "masters", subject: "Business and management", providers: ["p1"] },
  { title: "MSc Counselling and Psychotherapy", level: "masters", subject: "Psychology and counselling", providers: ["p1"] },
  { title: "MSc Project Management", level: "masters", subject: "Construction and project management", providers: ["p1"], online: true },
  { title: "MSc Strategic Business Management", level: "masters", subject: "Business and management", providers: [], online: true },
  { title: "MSc Artificial Intelligence for Business", level: "masters", subject: "Computing and technology", providers: [], online: true },
  { title: "MSc Cyber Security Management", level: "masters", subject: "Computing and technology", providers: [], online: true },
  { title: "MSc Marketing", level: "masters", subject: "Marketing", providers: [], online: true },
];

export type Course = {
  id: string;
  title: string;
  level: LevelId;
  subject: Subject;
  cities: string[];
  online: boolean;
  isNew: boolean;
};

const cityOrder = ["London", "Manchester", "Birmingham", "Leeds", "Nottingham", "Newcastle", "Derby", "Sunderland", "Bristol", "Luton"];

export const courses: Course[] = raw.map((c) => {
  const set = new Set<string>(c.providers.flatMap((p) => providerCities[p]));
  return {
    id: c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    title: c.title,
    level: c.level,
    subject: c.subject,
    cities: cityOrder.filter((x) => set.has(x)),
    online: Boolean(c.online),
    isNew: Boolean(c.isNew),
  };
});

/* Split "BSc (Hons) Psychology…" into the award and the subject name, so the
   award can sit quietly above the title. */
const AWARD = /^(BSc \(Hons\)|BA \(Hons\)|LLB \(Hons\)|MSc|FdA|FdSc|HND in)\s+/;
export function splitTitle(title: string) {
  const m = title.match(AWARD);
  if (!m) return { award: "", name: title };
  return { award: m[1] === "HND in" ? "HND" : m[1], name: title.slice(m[0].length) };
}

/** Every city with at least one course, in display order. */
export const courseCities = cityOrder.filter((city) => courses.some((c) => c.cities.includes(city)));

export const entryNote =
  "Entry requirements vary by course and provider. Foundation year routes are designed for students without standard A-level entry requirements. Campus availability differs by course, and not every course runs at every location. Speak to us to check eligibility for your chosen course and preferred city.";
