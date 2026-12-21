export type PricingOption = {
  name: string;
  tier: string;
  description: string;
  note: string;
  formats: string[];
  features: string[];
  whatsappMessage: string;
};

export const pricingOptions: PricingOption[] = [
  {
    name: "Foundational Quran & Kids",
    tier: "Tier 01",
    description:
      "For children (5+) and adult beginners — Noorani Qaida, pronunciation, and fluent Quran recitation.",
    note: "Family and sibling learning options available after consultation.",
    formats: [
      "2 days per week learning plan",
      "3 days per week learning plan",
      "5 days per week learning plan",
    ],
    features: [
      "100% one-on-one scholar attention",
      "Male and female Alim/Alimah choice",
      "Monthly parent progress report",
      "Flexible make-up classes with notice",
    ],
    whatsappMessage:
      "Assalam-o-Alaikum! I would like to discuss pricing for Foundational Quran & Kids classes at Quran & Sunnah Nexus Academy.",
  },
  {
    name: "Arabic & Hifz al-Quran",
    tier: "Tier 02",
    description:
      "For Quran memorization, Arabic language, Tajweed mastery, and structured revision.",
    note: "Sabaq, Sabqi, and Manzil structure discussed according to student level.",
    formats: [
      "Part-week Hifz / Arabic learning plan",
      "Intensive Hifz learning plan",
      "Schedule tailored to student capacity",
    ],
    features: [
      "Certified Hafiz or Arabic scholar guidance",
      "Custom memorization tracking",
      "Tajweed and makharij corrections",
      "Assessment sessions as needed",
    ],
    whatsappMessage:
      "Assalam-o-Alaikum! I would like to discuss pricing for Arabic & Hifz al-Quran classes at Quran & Sunnah Nexus Academy.",
  },
  {
    name: "Classical Islamic Sciences",
    tier: "Tier 03",
    description:
      "For Fiqh, Aqeedah, Hadith, Seerah, and guided study with qualified scholars.",
    note: "Text-based traditional study plan arranged after individual consultation.",
    formats: [
      "One-to-one scholar sessions",
      "Monthly mentorship plan",
      "Schedule based on subject and availability",
    ],
    features: [
      "Qualified Alim faculty guidance",
      "Guided classical text study",
      "Flexible academic scheduling",
      "Assessment and learning feedback",
    ],
    whatsappMessage:
      "Assalam-o-Alaikum! I would like to discuss pricing for Classical Islamic Sciences at Quran & Sunnah Nexus Academy.",
  },
];
