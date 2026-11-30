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
    <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-5 sm:px-8">
      <a href={`/${lang}/`} className="font-semibold tracking-tight">
        {site.name}
      </a>
      <nav aria-label="Primary" className="order-3 w-full sm:order-none sm:w-auto">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem]">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`/${lang}/#${id}`}
                className="underline-offset-4 decoration-signal decoration-2 hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-2">
        <LangSwitch lang={lang} label={t.ui.switchTo} />
        <ThemeToggle label={t.ui.themeToggle} />
      </div>
    </header>
  );
}
