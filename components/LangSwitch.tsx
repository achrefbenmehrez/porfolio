"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/content";

type Props = { lang: Locale; label: string };

export function LangSwitch({ lang, label }: Props) {
  const other: Locale = lang === "en" ? "fr" : "en";
  const pathname = usePathname() ?? `/${lang}/`;
  const href = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      title={label}
      className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-rule px-3 font-mono text-xs uppercase hover:border-ink"
    >
      {other}
      <span className="sr-only"> · {label}</span>
    </a>
  );
}
