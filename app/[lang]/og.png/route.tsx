import { ImageResponse } from "next/og";
import { getContent, isLocale, locales } from "@/content";
import { site } from "@/content/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Builds /en/og.png and /fr/og.png at build time.
// shortcut: one OG image per language for every page; add per-case images if shared case links need them.
export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const t = getContent(lang);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f7f4ee",
          color: "#26211c",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#b8361c" }}>{t.hero.role}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 700, lineHeight: 0.95, letterSpacing: -5 }}>
          <span>Achref</span>
          <span>Ben Mehrez</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 28, borderTop: "3px solid #26211c", paddingTop: 24 }}>
          <span>{t.hero.focus.join(" · ")}</span>
          <span style={{ color: "#b8361c" }}>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
