export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export const caseSlugs = [
  "realsmile",
  "bookndish",
  "smilediag",
  "invoice-processing",
  "data360",
  "umrahdeals",
  "finova",
  "construix-ai",
  "al-arab-labs",
  "revoluai",
  "skywings",
  "compta-air",
  "ceo-it",
  "layeqplus",
  "dgtec",
] as const;
export type CaseSlug = (typeof caseSlugs)[number];

export type ExtLink = { label: string; url: string; /** Optional heading, e.g. the app name. */ group?: string };

export type CaseStudy = {
  slug: CaseSlug;
  name: string;
  tagline: string;
  /** Employer or context, e.g. "Trends Digital" or "Founder". */
  context: string;
  period?: string;
  url?: string;
  /** Extra outbound links, e.g. app store listings. */
  links?: ExtLink[];
  stack: string[];
  summary: string;
  problem: string;
  built: string[];
  role: string;
  outcomes: string[];
  /** Workflow steps, only as described in the CV. */
  flow?: string[];
  /** First image is the cover (home thumbnail + top of the case page); the rest render as feature blocks. */
  images?: { src: string; alt: string; width: number; height: number; title?: string; caption?: string }[];
};

export type Job = {
  employer: string;
  location: string;
  title: string;
  dates: string;
  points: string[];
  links?: ExtLink[];
};

export type Content = {
  meta: { title: string; description: string };
  ui: {
    skip: string;
    nav: { work: string; experience: string; skills: string; contact: string };
    themeToggle: string;
    languageName: string;
    switchTo: string;
    downloadCv: string;
    downloadAiCv: string;
    contactMe: string;
    sections: {
      work: string;
      experience: string;
      skills: string;
      education: string;
      languages: string;
      contact: string;
    };
    readCase: string;
    projectCount: string;
    /** "{n}" is replaced by the number of hidden items. */
    more: string;
    cv: string;
    caseLabels: {
      problem: string;
      built: string;
      role: string;
      stack: string;
      outcomes: string;
      flow: string;
      visit: string;
      apps: string;
      back: string;
      next: string;
      product: string;
    };
    contactLead: string;
    footer: string;
  };
  hero: {
    role: string;
    summary: [string, string];
    focus: string[];
    /** Short, CV-backed facts shown next to the intro. */
    now: { label: string; items: string[] };
  };
  cases: Record<CaseSlug, CaseStudy>;
  experience: Job[];
  skills: { group: string; items: string[] }[];
  education: { degree: string; school: string; dates: string }[];
  languages: { name: string; level: string }[];
};
