import type { StaticImageData } from "next/image";
import { courses, type Course, type Subject } from "./courses";

/* Health */
import healthCare from "@/assets/photos/courses/health-care-worker.jpg";
import healthHallway from "@/assets/photos/courses/health-hallway.jpg";
import healthNurse from "@/assets/photos/courses/health-nurse-patient.jpg";
import healthScrubs from "@/assets/photos/courses/health-scrubs.jpg";
import healthBP from "@/assets/photos/courses/health-blood-pressure.jpg";
import healthLab from "@/assets/photos/courses/health-skills-lab.jpg";
import healthRun from "@/assets/photos/courses/health-public-run.jpg";
/* Business */
import busMeeting from "@/assets/photos/courses/business-meeting.jpg";
import busBoard from "@/assets/photos/courses/business-team-board.jpg";
import busDiscussion from "@/assets/photos/courses/business-discussion.jpg";
import busSticky from "@/assets/photos/courses/business-sticky-notes.jpg";
import busScreen from "@/assets/photos/courses/business-team-screen.jpg";
import busKeynote from "@/assets/photos/courses/business-keynote.jpg";
import busTalk from "@/assets/photos/courses/business-talk.jpg";
import busBlazer from "@/assets/photos/courses/business-yellow-blazer.jpg";
import busHandshake from "@/assets/photos/courses/business-handshake.jpg";
import busSkyscrapers from "@/assets/photos/courses/business-skyscrapers.jpg";
import busCrossing from "@/assets/photos/courses/business-crossing.jpg";
/* Accounting */
import accLaptop from "@/assets/photos/courses/accounting-laptop.jpg";
import accCalc from "@/assets/photos/courses/accounting-calculator.jpg";
/* Computing */
import compHoodie from "@/assets/photos/courses/computing-hoodie.jpg";
import compPadlock from "@/assets/photos/courses/computing-padlock.jpg";
import compServers from "@/assets/photos/courses/computing-servers.jpg";
import compNeon from "@/assets/photos/courses/computing-neon-code.jpg";
import compMonitors from "@/assets/photos/courses/computing-monitors.jpg";
import compGlow from "@/assets/photos/courses/computing-glow.jpg";
import compDesk from "@/assets/photos/courses/computing-desk.jpg";
import compCode from "@/assets/photos/courses/computing-code.jpg";
/* Psychology */
import psySession from "@/assets/photos/courses/psychology-session.jpg";
import psyListening from "@/assets/photos/courses/psychology-listening.jpg";
import psyHands from "@/assets/photos/courses/psychology-hands.jpg";
import psyTogether from "@/assets/photos/courses/psychology-together.jpg";
import psySunrise from "@/assets/photos/courses/psychology-sunrise.jpg";
/* Law */
import lawLibrary from "@/assets/photos/courses/law-library.jpg";
import lawGavel from "@/assets/photos/courses/law-gavel.jpg";
import lawCourt from "@/assets/photos/courses/law-courtroom.jpg";
import lawPolice from "@/assets/photos/courses/law-police-lights.jpg";
/* Marketing */
import mktSocial from "@/assets/photos/courses/marketing-social.jpg";
import mktTeam from "@/assets/photos/courses/marketing-team.jpg";
import mktSwatches from "@/assets/photos/courses/marketing-swatches.jpg";
import mktEditing from "@/assets/photos/courses/marketing-editing.jpg";
/* Tourism and events */
import tourLobby from "@/assets/photos/courses/tourism-lobby.jpg";
import tourReception from "@/assets/photos/courses/tourism-reception.jpg";
import eventsConcert from "@/assets/photos/courses/events-concert.jpg";
/* Construction and project management */
import conBlueprints from "@/assets/photos/courses/construction-blueprints.jpg";
import conCranes from "@/assets/photos/courses/construction-cranes.jpg";
import conSunset from "@/assets/photos/courses/construction-sunset.jpg";
import conFrame from "@/assets/photos/courses/construction-frame.jpg";
import pmTodo from "@/assets/photos/courses/project-todo.jpg";
/* Fashion */
import fashStudio from "@/assets/photos/courses/fashion-studio.jpg";

/* Home page "Popular courses" tiles: their own photos, not used on any card. */
import tileHealth from "@/assets/photos/pages/tile-health.jpg";
import tileBusiness from "@/assets/photos/pages/tile-business.jpg";

export type Photo = { src: StaticImageData; alt: string; focus?: string };

/**
 * One photo per course, in the same order the courses appear in
 * lib/courses.ts for that subject. Every course card on the site gets its
 * own image; nothing is repeated.
 */
const bySubject: Record<Subject, Photo[]> = {
  "Health and social care": [
    { src: healthCare, alt: "A care worker smiling and talking with an older woman" }, // Health, Wellbeing and Social Care
    { src: healthHallway, alt: "Healthcare staff walking together down a hospital corridor" }, // Health and Care Management (FY)
    { src: healthNurse, alt: "A nurse sharing a smile with an elderly patient" }, // Health and Social Care (FY)
    { src: healthScrubs, alt: "A smiling healthcare worker in blue scrubs with a stethoscope", focus: "50% 30%" }, // HND Healthcare Practice
    { src: healthBP, alt: "A clinician taking a patient's blood pressure" }, // FdSc Health and Care Management
    { src: healthLab, alt: "A student taking a blood pressure reading in a skills lab" }, // Top-up
    { src: healthRun, alt: "Crowds of runners filling a city street" }, // Public Health
  ],
  "Business and management": [
    { src: busSticky, alt: "A team planning with sticky notes on a glass wall" },
    { src: busMeeting, alt: "A business team talking around a table in a bright office" },
    { src: busBlazer, alt: "A confident businesswoman in a yellow blazer holding a tablet", focus: "50% 25%" },
    { src: busKeynote, alt: "A speaker presenting on a big screen to a packed audience" },
    { src: busScreen, alt: "Colleagues gathered around a screen, working on an idea" },
    { src: busBoard, alt: "Colleagues planning a project in front of a chalkboard" },
    { src: busHandshake, alt: "Two businessmen shaking hands across a desk" },
    { src: busTalk, alt: "A speaker on stage giving a talk to a full room" },
    { src: busCrossing, alt: "A man in a suit crossing a black and white zebra crossing" },
    { src: busDiscussion, alt: "Professionals in discussion during an office meeting" },
    { src: busSkyscrapers, alt: "Looking up between glass skyscrapers" },
  ],
  "Accounting and finance": [
    { src: accLaptop, alt: "Someone working on a laptop showing financial charts" },
    { src: accCalc, alt: "Hands working with a calculator and notebook" },
  ],
  "Computing and technology": [
    { src: compNeon, alt: "Colourful code on a laptop screen in neon light" },
    { src: compMonitors, alt: "A developer working across two monitors in a dark room" },
    { src: compGlow, alt: "Screens of code glowing blue in a dark workspace" },
    { src: compHoodie, alt: "A person in a hoodie at screens full of green code" }, // HND Cyber Security
    { src: compDesk, alt: "A laptop showing code on a tidy desk with a plant" },
    { src: compCode, alt: "A laptop with lines of code on screen" },
    { src: compServers, alt: "Rows of server fans lit in purple and blue" }, // MSc AI for Business
    { src: compPadlock, alt: "A red padlock on a glowing laptop keyboard" }, // MSc Cyber Security
  ],
  "Psychology and counselling": [
    { src: psyTogether, alt: "A group of friends in bright clothes with their arms round each other" }, // Applied Business Psychology
    { src: psySession, alt: "A counsellor taking notes while talking with a client" }, // Psychology with Counselling (IFY)
    { src: psySunrise, alt: "Four friends arm in arm watching the sunrise" }, // Psychology (FY)
    { src: psyListening, alt: "A young woman talking with a counsellor" }, // Psychology with Counselling (FY)
    { src: psyHands, alt: "Two people holding hands in support" }, // MSc Counselling and Psychotherapy
  ],
  "Law and criminology": [
    { src: lawCourt, alt: "A wood-panelled courtroom" }, // LLB Law
    { src: lawLibrary, alt: "Shelves of old law books in a library" }, // Criminology and Psychology
    { src: lawGavel, alt: "A wooden gavel next to a book" }, // Psychology with Criminology
    { src: lawPolice, alt: "Police cars with flashing blue and red lights at night" }, // Criminology and Policing
  ],
  Marketing: [
    { src: mktSocial, alt: "Someone using a laptop and phone to manage social media" },
    { src: mktSwatches, alt: "A creative team choosing colours around a table" },
    { src: mktEditing, alt: "A creator editing video at a glowing desk setup" },
    { src: mktTeam, alt: "A team working together on laptops" },
  ],
  "Tourism, hospitality and events": [
    { src: tourLobby, alt: "A modern hotel lobby with a marble reception desk" },
    { src: tourReception, alt: "A grand hotel reception area" },
    { src: eventsConcert, alt: "A crowd under stage lights and confetti at a live event" }, // Event Management
  ],
  "Construction and project management": [
    { src: conSunset, alt: "Construction workers silhouetted on a building site at sunset" }, // Construction Management (FY)
    { src: pmTodo, alt: "Hands holding To Do, Doing and Done sticky notes" }, // Project Management (IFY)
    { src: conBlueprints, alt: "People reviewing architectural plans on a desk", focus: "50% 40%" }, // Project Management (FY)
    { src: conFrame, alt: "A builder working high on a timber frame against a blue sky" }, // HND Construction
    { src: conCranes, alt: "Cranes over a building under construction", focus: "50% 35%" }, // MSc Project Management
  ],
  Fashion: [{ src: fashStudio, alt: "A fashion designer working in her studio" }],
};

/** Each course's position within its subject, in course-list order. */
const positionInSubject = new Map<string, number>();
{
  const seen: Partial<Record<Subject, number>> = {};
  for (const c of courses) {
    const n = seen[c.subject] ?? 0;
    positionInSubject.set(c.id, n);
    seen[c.subject] = n + 1;
  }
}

/** The photo for a course. Unique per course (falls back to cycling only if
    a new course is added without adding a photo for it). */
export function coursePhoto(course: Course): Photo {
  const set = bySubject[course.subject];
  return set[(positionInSubject.get(course.id) ?? 0) % set.length];
}

/** Photos for the home page subject tiles. */
export const featuredPhotos: Partial<Record<Subject, Photo>> = {
  "Health and social care": {
    src: tileHealth,
    alt: "A smiling doctor in blue scrubs, arms folded, under theatre lights",
    focus: "50% 30%",
  },
  "Business and management": { src: tileBusiness, alt: "A business team celebrating together in an office" },
};
