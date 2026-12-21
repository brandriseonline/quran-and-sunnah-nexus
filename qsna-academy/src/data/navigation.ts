import { globalRegions } from "@/data/global-regions";

export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

export type NavGroup = {
  id: string;
  label: string;
  href: string;
  items: NavItem[];
  note?: string;
};

const regionFlags: Record<string, string> = {
  usa: "🇺🇸",
  uk: "🇬🇧",
  canada: "🇨🇦",
  australia: "🇦🇺",
  europe: "🇪🇺",
  gulf: "🇦🇪",
  ireland: "🇮🇪",
  "new-zealand": "🇳🇿",
  singapore: "🇸🇬",
  "south-africa": "🇿🇦",
};

export const navGroups: NavGroup[] = [
  {
    id: "courses",
    label: "Courses",
    href: "/courses",
    items: [
      { href: "/courses", label: "All Courses", description: "Browse the full course catalogue." },
      { href: "/learning-paths", label: "Learning Paths", description: "See structured study routes." },
      { href: "/explore-islam", label: "Explore Islam", description: "A welcoming route for new learners." },
    ],
  },
  {
    id: "global-classes",
    label: "Global Classes",
    href: "/global-classes",
    note: "Regions for scheduling guidance, not language options.",
    items: globalRegions.map((region) => ({
      href: `/global-classes/${region.slug}`,
      label: `${regionFlags[region.slug] ?? ""} ${region.name} Classes`.trim(),
      description: region.summary,
    })),
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    items: [
      { href: "/about", label: "About Us", description: "Mission, approach and values." },
      { href: "/teachers", label: "Our Faculty", description: "Learn about our qualified teaching faculty." },
      { href: "/how-it-works", label: "How It Works", description: "The learner journey." },
      { href: "/testimonials", label: "Student Reviews", description: "What students say." },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    href: "/blog",
    items: [
      { href: "/blog", label: "Blog & Articles", description: "Articles and resources." },
      { href: "/student-resources", label: "Student Resources", description: "Helpful links for learners." },
      { href: "/faq", label: "FAQ", description: "Expandable answers and guidance." },
    ],
  },
];

export const directNavLinks: NavItem[] = [
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const trialNavLink: NavItem = {
  href: "/free-trial",
  label: "Book Free Trial",
};
