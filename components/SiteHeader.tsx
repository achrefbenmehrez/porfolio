import type { Content, Locale } from "@/content";
import { site } from "@/content/site";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";

type Props = { lang: Locale; t: Content };

export function SiteHeader({ lang, t }: Props) {
  const links = [
    ["work", t.ui.nav.work],
    ["experience", t.ui.nav.experience],
    ["skills", t.ui.nav.skills],
    ["contact", t.ui.nav.contact],
  ] as const;

  return (
    // Sticky on large screens only: on phones a two-row sticky bar would eat the viewport.
    <header className="z-40 border-b border-transparent bg-paper lg:sticky lg:top-0 lg:border-rule">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8">
        <a href={`/${lang}/`} className="inline-flex min-h-11 items-center font-semibold tracking-tight">
          {site.name}
        </a>
        <nav aria-label="Primary" className="order-3 -mx-3 w-full sm:order-none sm:mx-0 sm:w-auto">
          <ul className="flex flex-wrap text-[0.95rem]">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`/${lang}/#${id}`}
                  className="inline-flex min-h-11 items-center px-3 underline-offset-4 decoration-signal decoration-2 hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.cv[lang]}
            download
            className="hidden h-10 items-center rounded-full bg-ink px-4 text-sm font-semibold text-paper transition-opacity hover:opacity-85 sm:inline-flex"
          >
            {t.ui.cv} <span aria-hidden="true" className="ml-1.5">↓</span>
          </a>
          <LangSwitch lang={lang} label={t.ui.switchTo} />
          <ThemeToggle label={t.ui.themeToggle} />
        </div>
      </div>
    </header>
  );
}
