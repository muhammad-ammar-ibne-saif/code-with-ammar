import type { StaticImageData } from "next/image";
import baitbazi from "@/assets/g-baitbazi.webp";
import crowd from "@/assets/g-crowd.webp";
import delegates from "@/assets/g-delegates.webp";
import firstCrowd from "@/assets/g-first-crowd.webp";
import firstStage from "@/assets/g-first-stage.webp";
import hall from "@/assets/g-hall.webp";
import inikaas from "@/assets/g-inikaas.webp";
import launch from "@/assets/g-launch.webp";
import meeting from "@/assets/g-meeting.webp";
import mushaira from "@/assets/g-mushaira.webp";
import stage from "@/assets/g-stage.webp";
import sukhanwar from "@/assets/g-sukhanwar.webp";

export type Photo = { src: StaticImageData; alt: string; caption: string };

export const facts = [
  { value: "1,500", label: "people at the IDRAAK 2.0 mushaira" },
  { value: "150+", label: "delegates from across Pakistan" },
  { value: "18", label: "competition categories in one festival" },
  { value: "First", label: "magazine in the society's history" },
];

export const events = [
  {
    name: "IDRAAK 2.0, All Pakistan Mushaira",
    when: "25 November 2026",
    role: "President, COMSATS Literary Society",
    text: "An evening of Urdu poetry in the open courtyard at COMSATS Lahore, with 1,500 people in the audience and 13 poets and hosts on the bill. It was the second mushaira we held that semester.",
    did: ["Planned the programme, stage and schedule with the CLS team", "Worked with the university on approval and guests", "Brought in sponsors and stall partners"],
    photo: { src: crowd, alt: "A full courtyard at night, facing the lit IDRAAK stage" },
  },
  {
    name: "IDRAAK 2.0, literary competitions",
    when: "18 December 2026",
    role: "President, COMSATS Literary Society",
    text: "More than 150 delegates from universities across Pakistan competed in 18 categories, nine in Urdu and nine in English. Six ran on campus and twelve online.",
    did: ["Wrote the event plan and day schedule", "Set up online entries and category rules", "Ran the day from check-in to prize giving"],
    photo: { src: delegates, alt: "Organisers and delegates together at the end of the competition day" },
  },
  {
    name: "IN'IKAAS, the first magazine",
    when: "Autumn 2026",
    role: "President, and the one who named it",
    text: "COMSATS Lahore had no literary magazine, so we made one: poetry, fiction, essays, book reviews and investigative journalism in Urdu and English. It opened with its own mushaira.",
    did: ["Led it from idea to print and online reader", "Published my own investigative report in it", "Built the website where anyone can read it"],
    photo: { src: launch, alt: "Three people presenting the first printed issue at the launch" },
  },
  {
    name: "The first IDRAAK",
    when: "2025",
    role: "Vice President, COMSATS Literary Society",
    text: "The first all-Pakistan literary festival held at COMSATS Lahore, with competitions and a mushaira. It set the pattern for the second one.",
    did: ["Managed the festival from planning to closing night"],
    photo: { src: firstCrowd, alt: "Hundreds of students seated under floodlights at the first IDRAAK" },
  },
];

export const gallery: Photo[] = [
  { src: mushaira, alt: "Poets seated on stage in front of the IDRAAK backdrop, with the audience below", caption: "IDRAAK 2.0 mushaira" },
  { src: inikaas, alt: "Poets on a floor stage in front of the IN'IKAAS backdrop", caption: "IN'IKAAS launch night" },
  { src: sukhanwar, alt: "Contestants and judges on stage holding certificates", caption: "Sukhanwar '26" },
  { src: firstStage, alt: "The audience seen from a stage lined with red and white flowers", caption: "The first IDRAAK" },
  { src: delegates, alt: "Organisers and delegates in a group photo", caption: "Competition day" },
  { src: stage, alt: "The IDRAAK stage before the audience arrives", caption: "Before the doors open" },
  { src: meeting, alt: "Five people talking around a meeting table", caption: "Planning a partnership" },
  { src: hall, alt: "Judges and students seated in the seminar hall", caption: "In the seminar hall" },
  { src: baitbazi, alt: "Two contestants on a sofa, one speaking into a microphone", caption: "Bait-bazi" },
  { src: launch, alt: "The first printed issue of IN'IKAAS being presented", caption: "The first issue" },
];
