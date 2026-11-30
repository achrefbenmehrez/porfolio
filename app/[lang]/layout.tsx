import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Martian_Mono, Schibsted_Grotesk } from "next/font/google";
import { getContent, isLocale, locales, openGraphBase } from "@/content";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/SiteHeader";
import "../globals.css";

const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const martian = Martian_Mono({ subsets: ["latin"], variable: "--font-martian", display: "swap", weight: ["400"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getContent(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title, template: `%s · ${site.name}` },
    description: meta.description,
    authors: [{ name: site.name, url: site.url }],
    icons: { icon: "/favicon.svg" },
    openGraph: {
      ...openGraphBase(lang),
      type: "website",
      url: `/${lang}/`,
      title: meta.title,
      description: meta.description,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1916" },
  ],
};

// The only client-side code on the site: apply the stored or system theme before paint, and
// wire the theme toggle. React is stripped from the exported HTML (scripts/strip-runtime.mjs).
const themeScript = `(function(){var d=document.documentElement;function sync(){document.querySelectorAll("[data-theme-toggle]").forEach(function(b){b.setAttribute("aria-pressed",String(d.dataset.theme==="dark"))})}try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t}catch(e){d.dataset.theme="light"}document.addEventListener("DOMContentLoaded",sync);document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("[data-theme-toggle]"))return;var n=d.dataset.theme==="dark"?"light":"dark";d.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}sync()})})()`;

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getContent(lang);

  return (
    <html lang={lang} className={`${grotesk.variable} ${martian.variable}`} suppressHydrationWarning>
      <head>
        <script id="site-theme" dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {t.ui.skip}
        </a>
        <SiteHeader lang={lang} t={t} />
        <main id="main">{children}</main>
        <footer className="mx-auto max-w-7xl border-t border-rule px-5 py-8 text-sm text-muted sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.ui.footer}
          </p>
        </footer>
      </body>
    </html>
  );
}
