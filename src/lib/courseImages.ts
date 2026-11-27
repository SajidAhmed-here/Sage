import type { StaticImageData } from "next/image";
import type { Course, Subject } from "./courses";

import healthCare from "@/assets/photos/courses/health-care-worker.jpg";
import healthLab from "@/assets/photos/courses/health-skills-lab.jpg";
import healthNurse from "@/assets/photos/courses/health-nurse-patient.jpg";
import busMeeting from "@/assets/photos/courses/business-meeting.jpg";
import busBoard from "@/assets/photos/courses/business-team-board.jpg";
import busDiscussion from "@/assets/photos/courses/business-discussion.jpg";
import accLaptop from "@/assets/photos/courses/accounting-laptop.jpg";
import accCalc from "@/assets/photos/courses/accounting-calculator.jpg";
import compDesk from "@/assets/photos/courses/computing-desk.jpg";
import compCode from "@/assets/photos/courses/computing-code.jpg";
import psySession from "@/assets/photos/courses/psychology-session.jpg";
import psyListening from "@/assets/photos/courses/psychology-listening.jpg";
import conBlueprints from "@/assets/photos/courses/construction-blueprints.jpg";
import conCranes from "@/assets/photos/courses/construction-cranes.jpg";
import lawLibrary from "@/assets/photos/courses/law-library.jpg";
import lawGavel from "@/assets/photos/courses/law-gavel.jpg";
import mktSocial from "@/assets/photos/courses/marketing-social.jpg";
import mktTeam from "@/assets/photos/courses/marketing-team.jpg";
import tourLobby from "@/assets/photos/courses/tourism-lobby.jpg";
import tourReception from "@/assets/photos/courses/tourism-reception.jpg";
import fashStudio from "@/assets/photos/courses/fashion-studio.jpg";
import fashFitting from "@/assets/photos/courses/fashion-fitting.jpg";

export type Photo = { src: StaticImageData; alt: string; focus?: string };

/** Two or three photos per subject, so neighbouring cards don't repeat. */
export const subjectPhotos: Record<Subject, Photo[]> = {
  "Health and social care": [
    { src: healthCare, alt: "A care worker smiling and talking with an older woman" },
    { src: healthLab, alt: "A student taking a blood pressure reading in a skills lab" },
    { src: healthNurse, alt: "A nurse sharing a smile with an elderly patient" },
  ],
  "Business and management": [
    { src: busMeeting, alt: "A business team talking around a table in a bright office" },
    { src: busBoard, alt: "Colleagues planning a project in front of a chalkboard" },
    { src: busDiscussion, alt: "Professionals in discussion during an office meeting" },
  ],
  "Accounting and finance": [
    { src: accLaptop, alt: "Someone working on a laptop showing financial charts" },
    { src: accCalc, alt: "Hands working with a calculator and notebook" },
  ],
  "Computing and technology": [
    { src: compDesk, alt: "A laptop showing code on a tidy desk with a plant" },
    { src: compCode, alt: "A laptop with lines of code on screen" },
  ],
  "Psychology and counselling": [
    { src: psySession, alt: "A counsellor taking notes while talking with a client" },
    { src: psyListening, alt: "A young woman talking with a counsellor" },
  ],
  "Law and criminology": [
    { src: lawLibrary, alt: "Shelves of old law books in a library" },
    { src: lawGavel, alt: "A wooden gavel next to a book" },
  ],
  Marketing: [
    { src: mktSocial, alt: "Someone using a laptop and phone to manage social media" },
    { src: mktTeam, alt: "A team working together on laptops" },
  ],
  "Tourism, hospitality and events": [
    { src: tourLobby, alt: "A modern hotel lobby with a marble reception desk" },
    { src: tourReception, alt: "A grand hotel reception area" },
  ],
  "Construction and project management": [
    { src: conBlueprints, alt: "People reviewing architectural plans on a desk", focus: "50% 40%" },
    { src: conCranes, alt: "Cranes over a building under construction", focus: "50% 35%" },
  ],
  Fashion: [
    { src: fashStudio, alt: "A fashion designer working in her studio" },
    { src: fashFitting, alt: "Designers fitting a garment on a dress form" },
  ],
};

/** A stable photo for a course: its subject, varied by position in the list. */
export function coursePhoto(course: Course, index = 0): Photo {
  const set = subjectPhotos[course.subject];
  return set[index % set.length];
}
