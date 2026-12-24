import type { Metadata } from "next";
import { alternates, caseSlugs, getContent, locales, openGraphBase, type CaseSlug, type Locale } from "@/content";
import { Stage, isPortrait, type Img } from "@/components/Stage";
import { ExtLinks } from "@/components/ExtLinks";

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

/** Consecutive phone screenshots are shown side by side in one stage. */
function groupFeatures(images: Img[]): Img[][] {
  return images.reduce<Img[][]>((groups, img) => {
    const last = groups[groups.length - 1];
    if (last && last.length === 1 && isPortrait(last[0]) && isPortrait(img)) return [...groups.slice(0, -1), [last[0], img]];
    return [...groups, [img]];
  }, []);
}

const label = "text-lg font-semibold tracking-tight text-muted";

export default async function CaseStudyPage({ params }: Props) {
  const { lang, slug } = await params;
  const t = getContent(lang);
  const c = t.cases[slug];
  const L = t.ui.caseLabels;
  const nextSlug = caseSlugs[(caseSlugs.indexOf(slug) + 1) % caseSlugs.length];
  const next = t.cases[nextSlug];
  const [cover, ...features] = c.images ?? [];

  return (
    <article className="mx-auto max-w-7xl px-5 pb-20 pt-4 sm:px-8">
      <a
        href={`/${lang}/#work`}
        className="-ml-1 inline-flex min-h-11 items-center px-1 text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        <span aria-hidden="true">←&nbsp;</span>
        {L.back}
      </a>

      <header className="mt-8 grid gap-10 pb-12 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div>
          <p className="rise text-lg font-semibold text-signal">
            {c.tagline}
            <span className="font-normal text-muted"> · {c.period ? `${c.context}, ${c.period}` : c.context}</span>
          </p>
          <h1 className="rise mt-2 text-[clamp(2.75rem,8vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em] [animation-delay:60ms]">
            {c.name}
          </h1>
          <p className="rise mt-6 max-w-[55ch] text-xl leading-relaxed text-muted [animation-delay:120ms]">{c.summary}</p>
        </div>
        <dl className="grid gap-4 border-t border-ink pt-4 text-sm">
          <div>
            <dt className="text-muted">{L.role}</dt>
            <dd className="mt-0.5 font-medium">{c.role}</dd>
          </div>
          {c.stack.length > 0 && (
            <div>
            <dt className="text-muted">{L.stack}</dt>
            <dd className="mt-1 font-mono text-xs leading-relaxed">{c.stack.join(" · ")}</dd>
          </div>
          )}
          {c.url && (
            <div>
              <dt className="text-muted">{L.visit}</dt>
              <dd>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center font-semibold text-signal underline decoration-2 underline-offset-4"
                >
                  {c.url.replace(/^https?:\/\//, "")}&nbsp;<span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          )}
          {c.links && (
            <div>
              <dt className="text-muted">{L.apps}</dt>
              {[...new Set(c.links.map((l) => l.group))].map((g) => (
                <dd key={g ?? "links"} className="mt-1">
                  {g && <span className="block font-medium">{g}</span>}
                  <ExtLinks links={c.links!.filter((l) => l.group === g)} className="gap-y-0" />
                </dd>
              ))}
            </div>
          )}
        </dl>
      </header>

      {cover && (
        <figure>
          <Stage images={[cover]} tone="wash" eager />
          {cover.caption && <figcaption className="mt-3 text-sm text-muted">{cover.caption}</figcaption>}
        </figure>
      )}

      <div className="grid gap-x-12 gap-y-6 pt-16 lg:grid-cols-[15rem_1fr] lg:gap-y-16 lg:pt-24">
        <h2 className={label}>{L.problem}</h2>
        <p className="mb-6 max-w-[34ch] text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.025em] lg:mb-0">
          {c.problem}
        </p>

        <h2 className={label}>{L.outcomes}</h2>
        <ul className="mb-6 divide-y divide-rule border-y border-rule lg:mb-0">
          {c.outcomes.map((o) => (
            <li key={o} className="py-4 text-xl font-semibold tracking-tight sm:text-2xl">
              {o}
            </li>
          ))}
        </ul>

        {c.flow && (
          <>
            <h2 className={label}>{L.flow}</h2>
            <ol
              className="mb-6 grid gap-x-6 gap-y-5 lg:mb-0 lg:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
              style={{ "--steps": c.flow.length } as React.CSSProperties}
            >
              {c.flow.map((step, i) => (
                <li key={step} className="border-t-2 border-ink pt-3">
                  <span className="text-sm font-semibold tabular-nums text-signal">{i + 1}</span>
                  <p className="mt-1 leading-snug">{step}</p>
                </li>
              ))}
            </ol>
          </>
        )}

        <h2 className={label}>{L.built}</h2>
        <ul className="mb-6 max-w-[68ch] space-y-4 text-lg leading-relaxed lg:mb-0">
          {c.built.map((b) => (
            <li key={b} className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-signal">
              {b}
            </li>
          ))}
        </ul>

      </div>

      {features.length > 0 && (
        <section aria-labelledby="product-title" className="mt-20 border-t border-rule pt-16 lg:mt-28">
          <h2 id="product-title" className="text-3xl font-bold tracking-[-0.03em] lg:text-4xl">
            {L.product}
          </h2>
          <div className="mt-12 space-y-20 lg:space-y-28">
            {groupFeatures(features).map((group, i) => (
              <figure
                key={group[0].src}
                className={`grid gap-6 lg:gap-12 ${i % 2 ? "lg:grid-cols-[1fr_15rem]" : "lg:grid-cols-[15rem_1fr]"}`}
              >
                <figcaption className={`space-y-5 lg:pt-2 ${i % 2 ? "lg:order-2" : ""}`}>
                  {group.map((img) => (
                    <div key={img.src}>
                      {img.title && <h3 className="text-xl font-semibold tracking-tight">{img.title}</h3>}
                      {img.caption && <p className="mt-1.5 leading-relaxed text-muted">{img.caption}</p>}
                    </div>
                  ))}
                </figcaption>
                <Stage images={group} />
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav aria-label={L.next} className="mt-24 border-t border-ink pt-6">
        <a href={`/${lang}/work/${nextSlug}/`} className="group block">
          <span className="text-sm text-muted">{L.next}</span>
          <span className="mt-1 block text-3xl font-bold tracking-tight sm:text-5xl">
            <span className="decoration-signal decoration-2 underline-offset-8 group-hover:underline">{next.name}</span>{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
          <span className="mt-1 block text-muted">{next.tagline}</span>
        </a>
      </nav>
    </article>
  );
}
