import type { Metadata } from "next";
import { alternates, caseSlugs, getContent, type CaseSlug, type Content, type Locale } from "@/content";
import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { ExtLinks } from "@/components/ExtLinks";
import { Stage, isPortrait, type Img } from "@/components/Stage";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang, "/") };
}

/** First projects get a large staged preview; the rest are tiles in a two-column grid. */
const FEATURED = 2;
/** Experience bullets shown before the "show more" fold. */
const VISIBLE_POINTS = 3;

// Home thumbnails: 640px copies made next to each image (see README, "Images").
const thumb = (src: string) => src.replace(/\.webp$/, "-640.webp");

function personJsonLd(t: Content) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Full-Stack Engineer",
    worksFor: { "@type": "Organization", name: "Trends Company" },
    description: t.meta.description,
    url: site.url,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Tunis", addressCountry: "TN" },
    sameAs: [site.linkedin, site.github],
    alumniOf: t.education.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
    knowsLanguage: ["ar", "en", "fr", "es", "de"],
    knowsAbout: t.hero.focus,
  };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const t = getContent(lang);
  const featured = caseSlugs.slice(0, FEATURED);
  const rest = caseSlugs.slice(FEATURED);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(t)).replace(/</g, "\\u003c") }}
      />

      <Hero lang={lang} t={t} />

      <Section
        id="work"
        title={t.ui.sections.work}
        space="loose"
        layout="wide"
        lead={t.ui.projectCount.replace("{n}", String(caseSlugs.length))}
      >
        <ol className="space-y-20 lg:space-y-28">
          {featured.map((slug) => (
            <FeaturedWork key={slug} lang={lang} t={t} slug={slug} />
          ))}
        </ol>
        <ol className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-28">
          {rest.map((slug) => (
            <WorkTile key={slug} lang={lang} t={t} slug={slug} />
          ))}
        </ol>
      </Section>

      <Section id="experience" title={t.ui.sections.experience}>
        <ol className="space-y-12">
          {t.experience.map((job) => (
            <li key={`${job.title}-${job.dates}`} className="grid gap-x-10 gap-y-2 md:grid-cols-[10rem_1fr]">
              <p className="text-sm tabular-nums text-muted md:pt-1.5">{job.dates}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.title}</h3>
                <p className="mt-0.5 text-muted">
                  {job.employer} · {job.location}
                </p>
                <Points points={job.points} moreLabel={t.ui.more} lang={lang} t={t} />
                <ExtLinks links={job.links} className="mt-2" />
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title={t.ui.sections.skills} space="tight">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
          {t.skills.map((s) => (
            <div key={s.group} className="border-t border-rule pt-3">
              <dt className="font-semibold">{s.group}</dt>
              <dd className="mt-1 text-[0.95rem] leading-relaxed text-muted">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title={`${t.ui.sections.education} & ${t.ui.sections.languages}`} space="tight">
        <div className="grid gap-10 md:grid-cols-2">
          <ul className="space-y-5">
            {t.education.map((e) => (
              <li key={e.degree}>
                <p className="font-semibold">{e.degree}</p>
                <p className="text-muted">
                  {e.school} · <span className="tabular-nums">{e.dates}</span>
                </p>
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-rule border-y border-rule">
            {t.languages.map((l) => (
              <li key={l.name} className="flex justify-between py-2.5">
                <span>{l.name}</span>
                <span className="text-muted">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Contact lang={lang} t={t} />
    </>
  );
}

type WorkProps = { lang: Locale; t: Content; slug: CaseSlug };

function FeaturedWork({ lang, t, slug }: WorkProps) {
  const c = t.cases[slug];
  const imgs = c.images ?? [];
  const phone = imgs.find((img, i) => i > 0 && isPortrait(img));
  const stage: Img[] = phone ? [imgs[0], phone] : imgs.slice(0, 1);
  return (
    <li>
      <a href={`/${lang}/work/${slug}/`} className="group block">
        {stage.length > 0 && (
          <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <Stage images={stage} tone="wash" decorative />
          </div>
        )}
        <div className="mt-6 grid gap-x-10 gap-y-3 lg:grid-cols-[1fr_17rem]">
          <div>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              <span className="decoration-signal decoration-2 underline-offset-[6px] group-hover:underline">{c.name}</span>
              <span className="font-semibold text-muted"> · {c.tagline}</span>
            </h3>
            <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-muted">{c.summary}</p>
          </div>
          <div className="space-y-2 lg:pt-1.5">
            <p className="font-medium">{c.outcomes[0]}</p>
            {c.stack.length > 0 && <p className="font-mono text-xs leading-relaxed text-muted">{c.stack.slice(0, 5).join(" · ")}</p>}
            <p className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-signal">
              {t.ui.readCase}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </p>
          </div>
        </div>
      </a>
    </li>
  );
}

function WorkTile({ lang, t, slug }: WorkProps) {
  const c = t.cases[slug];
  const cover = c.images?.[0];
  return (
    <li>
      <a href={`/${lang}/work/${slug}/`} className="group block">
        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-paper-2">
          {cover ? (
            <img
              src={thumb(cover.src)}
              srcSet={`${thumb(cover.src)} 640w, ${cover.src} ${cover.width}w`}
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 92vw"
              alt=""
              width={640}
              height={Math.round((640 * cover.height) / cover.width)}
              loading="lazy"
              decoding="async"
              className="shot h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <FlowTile steps={c.flow ?? []} />
          )}
        </div>
        <h3 className="mt-5 text-xl font-bold tracking-tight sm:text-2xl">
          <span className="decoration-signal decoration-2 underline-offset-[6px] group-hover:underline">{c.name}</span>
          <span aria-hidden="true" className="ml-2 inline-block text-signal transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </h3>
        <p className="mt-0.5 font-semibold text-muted">{c.tagline}</p>
        <p className="mt-3 max-w-[56ch] leading-relaxed text-muted">{c.summary}</p>
        <p className="mt-3 font-medium">{c.outcomes[0]}</p>
        {c.stack.length > 0 && <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{c.stack.slice(0, 5).join(" · ")}</p>}
      </a>
    </li>
  );
}

/** Stand-in visual for projects with no public screenshots: the workflow itself, as described in the CV. */
function FlowTile({ steps }: { steps: string[] }) {
  return (
    <ol aria-hidden="true" className="flex h-full flex-col justify-center gap-[clamp(0.35rem,1.2vw,0.8rem)] bg-wash px-[8%]">
      {steps.map((step, i) => (
        <li key={step} className="flex items-baseline gap-3 text-[clamp(0.9rem,1.5vw,1.15rem)] font-semibold leading-snug">
          <span className="w-5 shrink-0 text-sm tabular-nums text-signal">{i + 1}</span>
          <span className="line-clamp-2">{step}</span>
        </li>
      ))}
    </ol>
  );
}

/** "RealSmile: did X" -> bold lead, linked to its case study when one exists. */
function PointText({ text, lang, t }: { text: string; lang: Locale; t: Content }) {
  const m = text.match(/^([^:]{2,48}?)\s?:\s(.*)$/s);
  if (!m) return <>{text}</>;
  const [, lead, body] = m;
  const slug = caseSlugs.find((k) => lead.includes(t.cases[k].name));
  const label = <strong className="font-semibold text-ink">{lead}</strong>;
  return (
    <>
      {slug ? (
        <a href={`/${lang}/work/${slug}/`} className="underline decoration-signal decoration-1 underline-offset-4 hover:decoration-2">
          {label}
        </a>
      ) : (
        label
      )}
      {": "}
      {body}
    </>
  );
}

function Points({ points, moreLabel, lang, t }: { points: string[]; moreLabel: string; lang: Locale; t: Content }) {
  const shown = points.slice(0, VISIBLE_POINTS);
  const hidden = points.slice(VISIBLE_POINTS);
  const item = (p: string) => (
    <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-signal">
      <PointText text={p} lang={lang} t={t} />
    </li>
  );
  return (
    <>
      <ul className="mt-4 max-w-[68ch] space-y-2.5">{shown.map(item)}</ul>
      {hidden.length > 0 && (
        // Native <details>: works with no JavaScript and is keyboard accessible by default.
        <details className="group mt-3 max-w-[68ch]">
          <summary className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-signal">
            {moreLabel.replace("{n}", String(hidden.length))}
            <span aria-hidden="true" className="transition-transform duration-300 group-open:rotate-90">
              →
            </span>
          </summary>
          <ul className="mt-2 space-y-2.5">{hidden.map(item)}</ul>
        </details>
      )}
    </>
  );
}

function Hero({ lang, t }: { lang: Locale; t: Content }) {
  const [role, scope] = t.hero.role.split(" · ");
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pb-6 pt-8 sm:px-8 sm:pt-12 lg:pb-8 lg:pt-14">
      <h1 id="hero-title" className="rise text-[clamp(2.9rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.045em]">
        Achref Ben Mehrez
      </h1>
      <p className="rise mt-5 text-[clamp(1.35rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.02em] [animation-delay:60ms]">
        {role}
        {scope && <span className="text-signal"> · {scope}</span>}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
        <div className="rise [animation-delay:120ms]">
          <div className="max-w-[60ch] space-y-3 text-lg leading-relaxed">
            <p>{t.hero.summary[0]}</p>
            <p className="text-muted">{t.hero.summary[1]}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-full bg-signal px-6 font-semibold text-on-signal transition-opacity hover:opacity-90"
            >
              {t.ui.contactMe}
            </a>
            <a
              href={site.cv[lang]}
              download
              className="inline-flex min-h-12 items-center rounded-full border border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              {t.ui.downloadCv}
            </a>
          </div>
          <p className="mt-6 font-mono text-xs leading-relaxed text-muted">{t.hero.focus.join(" · ")}</p>
        </div>

        <div className="rise on-signal self-start rounded-2xl bg-signal p-6 text-on-signal [animation-delay:180ms] sm:p-7">
          <h2 className="text-sm font-semibold">{t.hero.now.label}</h2>
          <ul className="mt-2 divide-y divide-on-signal/25">
            {t.hero.now.items.map((item) => (
              <li key={item} className="py-2.5 text-[1.05rem] font-medium leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact({ lang, t }: { lang: Locale; t: Content }) {
  const links = [
    { label: "LinkedIn", href: site.linkedin },
    { label: "GitHub", href: site.github },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-signal mt-8 scroll-mt-20 bg-signal text-on-signal">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="contact-title" className="text-3xl font-bold tracking-[-0.03em] lg:text-4xl">
          {t.ui.sections.contact}
        </h2>
        <p className="mt-4 max-w-[40ch] text-xl sm:text-2xl">{t.ui.contactLead}</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-10 inline-block break-all text-[clamp(1.6rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.03em] underline decoration-2 underline-offset-[0.15em] hover:decoration-4"
        >
          {site.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-6 text-lg font-medium">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} rel="me noopener" target="_blank" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {l.label} <span aria-hidden="true" className="ml-1">↗</span>
              </a>
            </li>
          ))}
          <li>
            <a href={site.cv[lang]} download className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {t.ui.downloadCv}
            </a>
          </li>
          <li>
            <a href={site.aiCv[lang]} download className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {t.ui.downloadAiCv}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
