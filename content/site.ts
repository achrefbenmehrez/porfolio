import type { Locale } from "./types";

// Facts shared by every language. Edit here, not in components.
export const site = {
  url: "https://achrefbenmehrez.vercel.app",
  name: "Achref Ben Mehrez",
  email: "achrefbenmehrez1@gmail.com",
  location: "Tunis, Tunisia",
  linkedin: "https://www.linkedin.com/in/achrefbenmehrez",
  github: "https://github.com/achrefbenmehrez",
  // Placeholder paths: drop the PDFs into public/cv/ with these names.
  cv: {
    en: "/cv/Achref-Ben-Mehrez-CV-EN.pdf",
    fr: "/cv/Achref-Ben-Mehrez-CV-FR.pdf",
  } satisfies Record<Locale, string>,
  /** English only: the AI-focused version of the CV. */
  aiCv: "/cv/Achref-Ben-Mehrez-CV-AI-Engineer.pdf",
} as const;
