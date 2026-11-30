import type { Metadata } from "next";
import { alternates, caseSlugs, getContent, locales, openGraphBase, type CaseSlug, type CaseStudy, type Locale } from "@/content";

type Props = { params: Promise<{ lang: Locale; slug: CaseSlug }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => caseSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = getContent(lang).cases[slug];
  const title = `${c.name}: ${c.tagline}`;
  return {
    title,
    description: c.summary,
    alternates: alternates(lang, `/work/${slug}/`),
    openGraph: { ...openGraphBase(lang), type: "article", url: `/${lang}/work/${slug}/`, title, description: c.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { lang, slug } = await params;
  const t = getContent(lang);
  const c = t.cases[slug];
  const L = t.ui.caseLabels;
  const nextSlug = caseSlugs[(caseSlugs.indexOf(slug) + 1) % caseSlugs.length];
  const next = t.cases[nextSlug];
  const [cover, ...features] = c.images ?? [];

  return (
    <article className="mx-auto max-w-7xl px-5 pb-20 pt-6 sm:px-8">
      <a href={`/${lang}/#work`} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
        <span aria-hidden="true">← </span>
        {L.back}
      </a>

      <header className="mt-10 grid gap-10 border-b border-rule pb-12 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <p className="rise font-mono text-sm text-signal">
            {c.tagline} <span className="text-muted">· {c.period ? `${c.context}, ${c.period}` : c.context}</span>
          </p>
          <h1 className="rise mt-3 text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em] [animation-delay:60ms]">
            {c.name}
          </h1>
          <p className="rise mt-6 max-w-[55ch] text-xl leading-relaxed text-muted [animation-delay:120ms]">{c.summary}</p>
        </div>
        <dl className="grid gap-4 text-sm">
          <div>
            <dt className="text-muted">{L.role}</dt>
            <dd className="mt-0.5">{c.role}</dd>
          </div>
          <div>
            <dt className="text-muted">{L.stack}</dt>
            <dd className="mt-1 font-mono text-xs leading-relaxed">{c.stack.join(" · ")}</dd>
          </div>
          {c.url && (
            <div>
              <dt className="text-muted">{L.visit}</dt>
              <dd className="mt-0.5">
                <a href={c.url} target="_blank" rel="noopener" className="font-semibold text-signal underline decoration-2 underline-offset-4">
                  {c.url.replace(/^https?:\/\//, "")} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      {cover && (
        <figure className="mt-12">
          <Shot img={cover} eager />
          {cover.caption && <figcaption className="mt-3 text-sm text-muted">{cover.caption}</figcaption>}
        </figure>
      )}

      <div className="grid gap-x-12 gap-y-14 py-14 lg:grid-cols-[14rem_1fr]">
        <h2 className="text-xl font-bold tracking-tight">{L.problem}</h2>
        <p className="max-w-[60ch] text-2xl leading-snug tracking-tight">{c.problem}</p>

        {c.flow && (
          <>
            <h2 className="text-xl font-bold tracking-tight">{L.flow}</h2>
            <ol className="grid border-l border-t border-rule sm:grid-cols-2 xl:grid-cols-3">
              {c.flow.map((step, i) => (
                <li key={step} className="border-b border-r border-rule bg-paper-2 p-5">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 leading-snug">{step}</p>
                </li>
              ))}
            </ol>
          </>
        )}

        <h2 className="text-xl font-bold tracking-tight">{L.built}</h2>
        <ul className="max-w-[70ch] space-y-4 text-lg leading-relaxed">
          {c.built.map((b) => (
            <li key={b} className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-signal">
              {b}
            </li>
          ))}
        </ul>

        <h2 className="text-xl font-bold tracking-tight">{L.outcomes}</h2>
        <ul className="space-y-3">
          {c.outcomes.map((o) => (
            <li key={o} className="border-t border-rule pt-3 text-xl font-semibold tracking-tight first:border-t-0 first:pt-0 sm:text-2xl">
              {o}
            </li>
          ))}
        </ul>
      </div>

      {features.length > 0 && (
        <section aria-labelledby="product-title" className="border-t border-rule pt-14">
          <h2 id="product-title" className="text-xl font-bold tracking-tight">
            {L.product}
          </h2>
          <div className="mt-10 space-y-20">
            {features.map((img) => (
              <figure key={img.src} className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-12">
                <figcaption className="lg:pt-2">
                  {img.title && <h3 className="text-lg font-semibold tracking-tight">{img.title}</h3>}
                  {img.caption && <p className="mt-2 leading-relaxed text-muted">{img.caption}</p>}
                </figcaption>
                <Shot img={img} />
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav aria-label={L.next} className="mt-20 border-t border-ink pt-6">
        <a href={`/${lang}/work/${nextSlug}/`} className="group block">
          <span className="text-sm text-muted">{L.next}</span>
          <span className="mt-1 block text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="decoration-signal decoration-2 underline-offset-8 group-hover:underline">{next.name}</span>{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
        </a>
      </nav>
    </article>
  );
}

type Img = NonNullable<CaseStudy["images"]>[number];

function Shot({ img, eager = false }: { img: Img; eager?: boolean }) {
  return (
    <img
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`h-auto w-full rounded-lg border border-rule bg-paper-2 ${img.height > img.width ? "max-w-xs" : ""} shadow-[0_1px_0_var(--rule),0_24px_48px_-24px_oklch(0.2_0.01_60/0.25)]`}
    />
  );
}
