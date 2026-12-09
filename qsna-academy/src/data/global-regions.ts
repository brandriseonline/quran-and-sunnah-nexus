import type { GlobalRegion } from "@/types";

export const globalRegions: GlobalRegion[] = [
  {
    slug: "usa",
    name: "USA",
    isDemo: true,
    summary: "Online learning for learners based in the United States.",
    schedulingNote: "Sessions would be planned around your local US time zone.",
  },
  {
    slug: "uk",
    name: "UK",
    isDemo: true,
    summary: "Online learning for learners based in the United Kingdom.",
    schedulingNote: "Sessions would be planned around UK time, including daylight saving changes.",
  },
  {
    slug: "canada",
    name: "Canada",
    isDemo: true,
    summary: "Online learning for learners across Canadian provinces.",
    schedulingNote: "Sessions would be planned around your local Canadian time zone.",
  },
  {
    slug: "australia",
    name: "Australia",
    isDemo: true,
    summary: "Online learning for learners across Australia.",
    schedulingNote: "Sessions would be planned around your local Australian time zone.",
  },
  {
    slug: "europe",
    name: "Europe",
    isDemo: true,
    summary: "Online learning for learners across European countries and regions.",
    schedulingNote: "Sessions would be planned around your local European time zone.",
  },
  {
    slug: "gulf",
    name: "Gulf",
    isDemo: true,
    summary: "Online learning for learners across the Arabian Gulf region.",
    schedulingNote: "Sessions would be planned around your local Gulf time zone.",
  },
  {
    slug: "ireland",
    name: "Ireland",
    isDemo: true,
    summary: "Online learning for learners based in Ireland.",
    schedulingNote: "Sessions would be planned around Irish local time.",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    isDemo: true,
    summary: "Online learning for learners based in New Zealand.",
    schedulingNote: "Sessions would be planned around New Zealand local time.",
  },
  {
    slug: "singapore",
    name: "Singapore",
    isDemo: true,
    summary: "Online learning for learners based in Singapore.",
    schedulingNote: "Sessions would be planned around Singapore time.",
  },
  {
    slug: "south-africa",
    name: "South Africa",
    isDemo: true,
    summary: "Online learning for learners based in South Africa.",
    schedulingNote: "Sessions would be planned around South African local time.",
  },
];
