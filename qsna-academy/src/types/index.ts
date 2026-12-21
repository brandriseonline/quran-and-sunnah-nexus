export type DemoRecord = {
  isDemo: boolean;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  nameUrdu?: string;
  description: string;
  ayahId?: string;
  hadithId?: string;
};

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type CourseModule = {
  title: string;
  description: string;
};

export type CourseDetail = {
  slug: string;
  description: string;
  overview: string;
  audience: string;
  outcomes: string[];
  modules: CourseModule[];
  texts: string[];
  prerequisites: string;
  certificate: string;
  duration: string;
  level: CourseLevel;
  format: string;
  language: string;
};

export type Course = DemoRecord & {
  slug: string;
  title: string;
  titleUrdu?: string;
  categoryId: string;
  summary?: string;
  description?: string;
  outcomes?: string[];
  audience?: string;
  language?: string;
  format?: string;
  duration?: string;
  level?: CourseLevel;
  featured?: boolean;
};

export type SacredText = {
  id: string;
  bismillah?: string;
  narration: string;
  arabic: string;
  urdu?: string;
  english: string;
  references: string[];
};

export type LearningPathStep = {
  title: string;
  courseSlug?: string;
};

export type LearningPath = DemoRecord & {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  steps: LearningPathStep[];
};

export type TeacherDetailSection = {
  title: string;
  items: string[];
};

export type Teacher = {
  slug: string;
  name: string;
  isPlaceholder?: boolean;
  title: string;
  image: string;
  imageAlt: string;
  experience?: string;
  summary: string;
  specializations: string[];
  languages?: string[];
  sections: TeacherDetailSection[];
};

export type Testimonial = DemoRecord & {
  id: string;
  quote: string;
  name: string;
  context: string;
  course: string;
};

export type Article = DemoRecord & {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  image: string;
  imageAlt: string;
  body: string[];
};

export type Faq = DemoRecord & {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export type GlobalRegion = DemoRecord & {
  slug: string;
  name: string;
  summary: string;
  schedulingNote: string;
};

export type SocialLink = {
  name: "Instagram" | "TikTok" | "Facebook" | "YouTube" | "X";
  url?: string | null;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  whatsapp: {
    number: string;
    displayNumber: string;
    greeting: string;
  };
  socials: SocialLink[];
  contact: {
    email: string | null;
    location: string;
  };
};
