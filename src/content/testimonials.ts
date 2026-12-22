import type { StaticImageData } from "next/image";
import roommate from "@/images/marks/roommate.webp";
import letra from "@/images/marks/letra.webp";
import bpr from "@/images/marks/bpr.webp";
import bantul from "@/images/marks/bantul.webp";

export type Testimonial = {
  name: string;
  role?: string;
  org: string;
  mark: StaticImageData;
  text: string;
};

// The first two and the last are translated from the approved Indonesian quotes on the CoreWorks Studio website.
export const testimonials: Testimonial[] = [
  {
    name: "Nadhif",
    role: "Owner",
    org: "Roommate Interior",
    mark: roommate,
    text: "Leads, projects, and finances are all in one place now. I can see where every project stands without asking people one by one.",
  },
  {
    name: "Alessandro",
    role: "Owner",
    org: "Letra Mahjong Club",
    mark: letra,
    text: "Players can book a table and pay from their own phones. We keep track of the schedule and payments from one panel.",
  },
  {
    name: "Manager",
    org: "BPR Kembang Parama",
    mark: bpr,
    text: "Jeremy understood what we needed and explained each stage of the work clearly.",
  },
  {
    name: "Tourism Office",
    org: "Bantul Regency",
    mark: bantul,
    text: "Discover Bantul puts tourism information, events, batik, and Javanese script in one app that is easy to use.",
  },
];
