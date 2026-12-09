import type { LearningPath } from "@/types";

export const learningPaths: LearningPath[] = [
  {
    slug: "quran-foundations-path",
    title: "Quran Foundations Path",
    audience: "Children and adult beginners",
    summary:
      "A proposed sequence from first recognition of the script to confident recitation with meaning.",
    steps: [
      { title: "Quran Reading Foundations", courseSlug: "quran-reading-foundations" },
      { title: "Short Surahs with Meaning", courseSlug: "short-surahs-with-meaning" },
      { title: "Tajweed Essentials", courseSlug: "tajweed-essentials" },
      { title: "Reflective recitation practice", courseSlug: undefined },
    ],
    isDemo: true,
  },
  {
    slug: "arabic-for-understanding-path",
    title: "Arabic for Understanding Path",
    audience: "Learners who want to read Islamic texts with greater independence",
    summary:
      "A proposed route from reading the script into grammar and guided text study.",
    steps: [
      { title: "Arabic for New Readers", courseSlug: "arabic-for-readers" },
      { title: "Arabic Grammar Pathway", courseSlug: "arabic-grammar-pathway" },
      { title: "Guided short text reading", courseSlug: undefined },
    ],
    isDemo: true,
  },
  {
    slug: "knowledge-and-character-path",
    title: "Knowledge & Character Path",
    audience: "Teens and adults seeking a balanced introduction",
    summary:
      "A proposed pathway connecting belief, seerah, hadith and practical character.",
    steps: [
      { title: "Foundations of Belief", courseSlug: "foundations-of-belief" },
      { title: "Seerah Journey", courseSlug: "seerah-journey" },
      { title: "Introduction to Hadith", courseSlug: "introduction-to-hadith" },
      { title: "Character & Adab", courseSlug: "character-and-adab" },
    ],
    isDemo: true,
  },
];
