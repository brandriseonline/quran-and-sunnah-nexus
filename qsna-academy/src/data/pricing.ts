export type PricingPlan = {
  label: string;
  price: string;
  unit: string;
  highlighted?: boolean;
};

export type PricingTier = {
  name: string;
  tier: string;
  description: string;
  siblingNote: string;
  plans: PricingPlan[];
  features: string[];
  whatsappMessage: string;
};

export type PricingRegion = {
  id: string;
  label: string;
  currency: string;
  tiers: PricingTier[];
};

const foundationalFeatures = [
  "100% one-on-one scholar attention",
  "Male and female Alim/Alimah choice",
  "Monthly parent progress report",
  "Free make-up classes with notice",
];

const hifzFeatures = [
  "Certified Hafiz or Arabic scholar",
  "Custom memorization tracker",
  "Tajweed and makharij corrections",
  "2 free assessment sessions",
];

const sciencesFeatures = [
  "Qualified Alim faculty with Fiqh specialization",
  "Guided classical text study",
  "Flexible academic scheduling",
  "Formal assessment and certification",
];

export const pricingRegions: PricingRegion[] = [
  {
    id: "usd",
    label: "USA",
    currency: "USD",
    tiers: [
      {
        name: "Foundational Quran & Kids",
        tier: "Tier 01",
        description:
          "Children (5+) and adult beginners — Noorani Qaida, pronunciation and fluent recitation.",
        siblingNote: "Sibling rate: save 20% on 2nd child (from $30/mo)",
        plans: [
          { label: "2 Days / Week (8 Sessions)", price: "$38", unit: "/mo" },
          { label: "3 Days / Week (12 Sessions)", price: "$55", unit: "/mo", highlighted: true },
          { label: "5 Days / Week (20 Sessions)", price: "$88", unit: "/mo" },
        ],
        features: foundationalFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 01 Quran classes (USD) for my family.",
      },
      {
        name: "Arabic & Hifz al-Quran",
        tier: "Tier 02",
        description: "Quran memorization, Arabic language and Tajweed mastery.",
        siblingNote: "Daily Sabaq, Sabqi and Manzil evaluation",
        plans: [
          { label: "3 Days / Week (12 Sessions)", price: "$75", unit: "/mo" },
          { label: "5 Days / Week (Intensive Hifz)", price: "$125", unit: "/mo" },
        ],
        features: hifzFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 02 Hifz or Arabic classes (USD).",
      },
      {
        name: "Classical Islamic Sciences",
        tier: "Tier 03",
        description: "Fiqh, Aqeedah, Hadith and Seerah with qualified scholars.",
        siblingNote: "Text-based traditional mutoon and structured readings",
        plans: [
          { label: "1-on-1 Scholar Rate", price: "$20–$28", unit: "/hr" },
          { label: "Monthly Mentorship", price: "from $140", unit: "/mo" },
        ],
        features: sciencesFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 03 Classical Islamic Sciences (USD).",
      },
    ],
  },
  {
    id: "gbp",
    label: "UK",
    currency: "GBP",
    tiers: [
      {
        name: "Foundational Quran & Kids",
        tier: "Tier 01",
        description:
          "Children (5+) and adult beginners — Noorani Qaida, pronunciation and fluent recitation.",
        siblingNote: "Sibling rate: save 20% on 2nd child (from £24/mo)",
        plans: [
          { label: "2 Days / Week (8 Sessions)", price: "£30", unit: "/mo" },
          { label: "3 Days / Week (12 Sessions)", price: "£44", unit: "/mo", highlighted: true },
          { label: "5 Days / Week (20 Sessions)", price: "£70", unit: "/mo" },
        ],
        features: foundationalFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 01 Quran classes (GBP) for my family.",
      },
      {
        name: "Arabic & Hifz al-Quran",
        tier: "Tier 02",
        description: "Quran memorization, Arabic language and Tajweed mastery.",
        siblingNote: "Daily Sabaq, Sabqi and Manzil evaluation",
        plans: [
          { label: "3 Days / Week (12 Sessions)", price: "£60", unit: "/mo" },
          { label: "5 Days / Week (Intensive Hifz)", price: "£98", unit: "/mo" },
        ],
        features: hifzFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 02 Hifz or Arabic classes (GBP).",
      },
      {
        name: "Classical Islamic Sciences",
        tier: "Tier 03",
        description: "Fiqh, Aqeedah, Hadith and Seerah with qualified scholars.",
        siblingNote: "Text-based traditional mutoon and structured readings",
        plans: [
          { label: "1-on-1 Scholar Rate", price: "£16–£25", unit: "/hr" },
          { label: "Monthly Mentorship", price: "from £110", unit: "/mo" },
        ],
        features: sciencesFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 03 Classical Islamic Sciences (GBP).",
      },
    ],
  },
  {
    id: "cad",
    label: "Canada",
    currency: "CAD",
    tiers: [
      {
        name: "Foundational Quran & Kids",
        tier: "Tier 01",
        description:
          "Children (5+) and adult beginners — Noorani Qaida, pronunciation and fluent recitation.",
        siblingNote: "Sibling rate: save 20% on 2nd child (from $41 CAD/mo)",
        plans: [
          { label: "2 Days / Week (8 Sessions)", price: "$52 CAD", unit: "/mo" },
          { label: "3 Days / Week (12 Sessions)", price: "$75 CAD", unit: "/mo", highlighted: true },
          { label: "5 Days / Week (20 Sessions)", price: "$120 CAD", unit: "/mo" },
        ],
        features: foundationalFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 01 Quran classes (CAD) for my family.",
      },
      {
        name: "Arabic & Hifz al-Quran",
        tier: "Tier 02",
        description: "Quran memorization, Arabic language and Tajweed mastery.",
        siblingNote: "Daily Sabaq, Sabqi and Manzil evaluation",
        plans: [
          { label: "3 Days / Week (12 Sessions)", price: "$105 CAD", unit: "/mo" },
          { label: "5 Days / Week (Intensive Hifz)", price: "$170 CAD", unit: "/mo" },
        ],
        features: hifzFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 02 Hifz or Arabic classes (CAD).",
      },
      {
        name: "Classical Islamic Sciences",
        tier: "Tier 03",
        description: "Fiqh, Aqeedah, Hadith and Seerah with qualified scholars.",
        siblingNote: "Text-based traditional mutoon and structured readings",
        plans: [
          { label: "1-on-1 Scholar Rate", price: "$28–$38 CAD", unit: "/hr" },
          { label: "Monthly Mentorship", price: "from $190 CAD", unit: "/mo" },
        ],
        features: sciencesFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 03 Classical Islamic Sciences (CAD).",
      },
    ],
  },
  {
    id: "aud",
    label: "Australia",
    currency: "AUD",
    tiers: [
      {
        name: "Foundational Quran & Kids",
        tier: "Tier 01",
        description:
          "Children (5+) and adult beginners — Noorani Qaida, pronunciation and fluent recitation.",
        siblingNote: "Sibling rate: save 20% on 2nd child (from $44 AUD/mo)",
        plans: [
          { label: "2 Days / Week (8 Sessions)", price: "$55 AUD", unit: "/mo" },
          { label: "3 Days / Week (12 Sessions)", price: "$80 AUD", unit: "/mo", highlighted: true },
          { label: "5 Days / Week (20 Sessions)", price: "$128 AUD", unit: "/mo" },
        ],
        features: foundationalFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 01 Quran classes (AUD) for my family.",
      },
      {
        name: "Arabic & Hifz al-Quran",
        tier: "Tier 02",
        description: "Quran memorization, Arabic language and Tajweed mastery.",
        siblingNote: "Daily Sabaq, Sabqi and Manzil evaluation",
        plans: [
          { label: "3 Days / Week (12 Sessions)", price: "$110 AUD", unit: "/mo" },
          { label: "5 Days / Week (Intensive Hifz)", price: "$180 AUD", unit: "/mo" },
        ],
        features: hifzFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 02 Hifz or Arabic classes (AUD).",
      },
      {
        name: "Classical Islamic Sciences",
        tier: "Tier 03",
        description: "Fiqh, Aqeedah, Hadith and Seerah with qualified scholars.",
        siblingNote: "Text-based traditional mutoon and structured readings",
        plans: [
          { label: "1-on-1 Scholar Rate", price: "$30–$40 AUD", unit: "/hr" },
          { label: "Monthly Mentorship", price: "from $200 AUD", unit: "/mo" },
        ],
        features: sciencesFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 03 Classical Islamic Sciences (AUD).",
      },
    ],
  },
  {
    id: "eur",
    label: "Europe",
    currency: "EUR",
    tiers: [
      {
        name: "Foundational Quran & Kids",
        tier: "Tier 01",
        description:
          "Children (5+) and adult beginners — Noorani Qaida, pronunciation and fluent recitation.",
        siblingNote: "Sibling rate: save 20% on 2nd child (from €28/mo)",
        plans: [
          { label: "2 Days / Week (8 Sessions)", price: "€35", unit: "/mo" },
          { label: "3 Days / Week (12 Sessions)", price: "€50", unit: "/mo", highlighted: true },
          { label: "5 Days / Week (20 Sessions)", price: "€80", unit: "/mo" },
        ],
        features: foundationalFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 01 Quran classes (EUR) for my family.",
      },
      {
        name: "Arabic & Hifz al-Quran",
        tier: "Tier 02",
        description: "Quran memorization, Arabic language and Tajweed mastery.",
        siblingNote: "Daily Sabaq, Sabqi and Manzil evaluation",
        plans: [
          { label: "3 Days / Week (12 Sessions)", price: "€68", unit: "/mo" },
          { label: "5 Days / Week (Intensive Hifz)", price: "€115", unit: "/mo" },
        ],
        features: hifzFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 02 Hifz or Arabic classes (EUR).",
      },
      {
        name: "Classical Islamic Sciences",
        tier: "Tier 03",
        description: "Fiqh, Aqeedah, Hadith and Seerah with qualified scholars.",
        siblingNote: "Text-based traditional mutoon and structured readings",
        plans: [
          { label: "1-on-1 Scholar Rate", price: "€18–€25", unit: "/hr" },
          { label: "Monthly Mentorship", price: "from €130", unit: "/mo" },
        ],
        features: sciencesFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 03 Classical Islamic Sciences (EUR).",
      },
    ],
  },
  {
    id: "aed",
    label: "Gulf",
    currency: "AED",
    tiers: [
      {
        name: "Foundational Quran & Kids",
        tier: "Tier 01",
        description:
          "Children (5+) and adult beginners — Noorani Qaida, pronunciation and fluent recitation.",
        siblingNote: "Sibling rate: save 20% on 2nd child (from AED 112/mo)",
        plans: [
          { label: "2 Days / Week (8 Sessions)", price: "AED 140", unit: "/mo" },
          { label: "3 Days / Week (12 Sessions)", price: "AED 200", unit: "/mo", highlighted: true },
          { label: "5 Days / Week (20 Sessions)", price: "AED 320", unit: "/mo" },
        ],
        features: foundationalFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 01 Quran classes (AED) for my family.",
      },
      {
        name: "Arabic & Hifz al-Quran",
        tier: "Tier 02",
        description: "Quran memorization, Arabic language and Tajweed mastery.",
        siblingNote: "Daily Sabaq, Sabqi and Manzil evaluation",
        plans: [
          { label: "3 Days / Week (12 Sessions)", price: "AED 275", unit: "/mo" },
          { label: "5 Days / Week (Intensive Hifz)", price: "AED 460", unit: "/mo" },
        ],
        features: hifzFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 02 Hifz or Arabic classes (AED).",
      },
      {
        name: "Classical Islamic Sciences",
        tier: "Tier 03",
        description: "Fiqh, Aqeedah, Hadith and Seerah with qualified scholars.",
        siblingNote: "Text-based traditional mutoon and structured readings",
        plans: [
          { label: "1-on-1 Scholar Rate", price: "AED 75–105", unit: "/hr" },
          { label: "Monthly Mentorship", price: "from AED 515", unit: "/mo" },
        ],
        features: sciencesFeatures,
        whatsappMessage:
          "Assalam-o-Alaikum! I am interested in Tier 03 Classical Islamic Sciences (AED).",
      },
    ],
  },
];
