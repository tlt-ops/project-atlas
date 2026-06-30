export type Locale = "en" | "zh";

export type LocalizedString = Record<Locale, string>;

export type LocalizedStringList = Record<Locale, string[]>;

export type ThemeMode = "light" | "dark" | "system";

export type ProjectCategory =
  | "AI"
  | "Computer Science"
  | "Mathematics"
  | "Research"
  | "Product"
  | "Design"
  | "Social Impact"
  | "Visualization"
  | "Academic";

export type ResearchType =
  | "IA"
  | "EE"
  | "Essay"
  | "Independent Research"
  | "Experiment";

export type AwardCategory =
  | "IB"
  | "TOEFL"
  | "SAT"
  | "Competition"
  | "Academic"
  | "Programming"
  | "Mathematics"
  | "School"
  | "Other";

export type ProjectStatus =
  | "concept"
  | "prototype"
  | "development"
  | "completed"
  | "archived"
  | "research";

export type ResearchStatus =
  | "concept"
  | "active"
  | "draft"
  | "submitted"
  | "published"
  | "archived"
  | "placeholder";

export type ProjectMediaType = "image" | "video" | "document" | "external";

export interface ContentLink {
  label: LocalizedString;
  href: string;
  placeholder: boolean;
}

export interface ContentMedia {
  type: ProjectMediaType;
  src: string;
  alt: LocalizedString;
  caption?: LocalizedString;
  placeholder: boolean;
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  website: string;
}

export interface Profile {
  name: string;
  identity: LocalizedString;
  shortPositioning: LocalizedString;
  narrative: LocalizedString;
  applicationPositioning: LocalizedString;
  interests: LocalizedStringList;
  educationPlaceholder: LocalizedString;
  futureGoalsPlaceholder: LocalizedString;
  contact: ContactInfo;
}

export interface NavigationItem {
  label: LocalizedString;
  href: string;
}

export interface Project {
  slug: string;
  coverImage: string;
  title: LocalizedString;
  timeline: LocalizedString;
  status: ProjectStatus;
  category: ProjectCategory[];
  shortDescription: LocalizedString;
  longDescription: LocalizedString;
  origin: LocalizedString;
  motivation: LocalizedString;
  coreQuestion: LocalizedString;
  journey: LocalizedStringList;
  turningPoint: LocalizedString;
  biggestChallenge: LocalizedString;
  biggestGrowth: LocalizedString;
  reflection: LocalizedString;
  futureDirection: LocalizedString;
  techStack: string[];
  media: ContentMedia[];
  github: ContentLink;
  demo: ContentLink;
  demoLink: string;
  time: LocalizedString;
  contribution: LocalizedString;
  process: LocalizedString;
  whatILearned: LocalizedString;
  gallery: string[];
  videos: string[];
  tags: string[];
  featured: boolean;
  placeholder: boolean;
}

export interface ResearchItem {
  slug: string;
  title: LocalizedString;
  subject: LocalizedString;
  type: ResearchType;
  status: ResearchStatus;
  statusLabel: LocalizedString;
  abstract: LocalizedString;
  researchQuestion: LocalizedString;
  methods: LocalizedString;
  tools: LocalizedStringList;
  keyInsight: LocalizedString;
  reflection: LocalizedString;
  publication: LocalizedString;
  file: ContentLink;
  fileLink: string;
  date: LocalizedString;
  tags: string[];
  placeholder: boolean;
}

export interface Award {
  id: string;
  title: LocalizedString;
  organization: LocalizedString;
  date: LocalizedString;
  category: AwardCategory;
  description: LocalizedString;
  verification: ContentLink;
  priority: number;
  certificateImage: string;
  verificationLink: string;
  placeholder: boolean;
}

export interface TimelineItem {
  id: string;
  date: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
  type: "education" | "project" | "research" | "award";
}

export interface ResumeMetric {
  id: string;
  label: LocalizedString;
  source: "projects" | "research" | "awards" | "timeline";
  description: LocalizedString;
}

export interface ResumeContent {
  support: {
    label: LocalizedString;
    title: LocalizedString;
    subtitle: LocalizedString;
  };
  download: {
    file: string;
    label: LocalizedString;
    missingTitle: LocalizedString;
    missingHelp: LocalizedString;
  };
  profileSummary: {
    label: LocalizedString;
    title: string;
    body: LocalizedString;
    skillGroups: LocalizedStringList;
  };
  metrics: ResumeMetric[];
  timeline: {
    label: LocalizedString;
    title: LocalizedString;
  };
}

export type ContactMethodType = "email" | "phone" | "github" | "linkedin" | "website";

export interface ContactMethod {
  id: string;
  type: ContactMethodType;
  label: LocalizedString;
  value: string;
  placeholder: boolean;
  public: boolean;
}

export interface ContactContent {
  info: ContactInfo;
  hero: {
    eyebrow: LocalizedString;
    title: LocalizedString;
    subtitle: LocalizedString;
  };
  methods: ContactMethod[];
  privacyNote: LocalizedString;
}

export interface ChatKnowledgeSource {
  id: string;
  type: "profile" | "project" | "research" | "award" | "resume" | "contact" | "timeline";
  title: LocalizedString;
  body: LocalizedString;
  tags: string[];
  placeholder: boolean;
}
