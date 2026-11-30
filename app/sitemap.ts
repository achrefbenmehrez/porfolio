import type { MetadataRoute } from "next";
import { caseSlugs } from "@/content";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...caseSlugs.map((s) => `/work/${s}/`)];
  return paths.flatMap((path) =>
    (["en", "fr"] as const).map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
      alternates: { languages: { en: `${site.url}/en${path}`, fr: `${site.url}/fr${path}` } },
    })),
  );
}
