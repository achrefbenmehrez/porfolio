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

/** First projects get a large staged preview; the rest are compact rows. */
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
    worksFor: { "@type": "Organization", name: "Trends Digital" },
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

      <Section id="work" title={t.ui.sections.work} space="loose">
        <ol className="space-y-16 lg:space-y-24">
          {featured.map((slug) => (
            <FeaturedWork key={slug} lang={lang} t={t} slug={slug} />
          ))}
        </ol>
        <ol className="mt-16 border-t border-rule lg:mt-24">
          {rest.map((slug) => (
            <WorkRow key={slug} lang={lang} t={t} slug={slug} />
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
                <Points points={job.points} moreLabel={t.ui.more} />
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
            <p className="font-mono text-xs leading-relaxed text-muted">{c.stack.slice(0, 5).join(" · ")}</p>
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

function WorkRow({ lang, t, slug }: WorkProps) {
  const c = t.cases[slug];
  const cover = c.images?.[0];
  return (
    <li className="border-b border-rule">
      <a
        href={`/${lang}/work/${slug}/`}
        className="group grid gap-x-10 gap-y-4 py-8 sm:grid-cols-[1fr_14rem] lg:grid-cols-[1fr_19rem]"
      >
        <span>
          <span className="block text-xl font-bold tracking-tight sm:text-2xl">
            <span className="decoration-signal decoration-2 underline-offset-[6px] group-hover:underline">{c.name}</span>
            <span className="font-semibold text-muted"> · {c.tagline}</span>
            <span aria-hidden="true" className="ml-2 inline-block text-signal transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
          <span className="mt-2 block max-w-[62ch] text-muted">{c.summary}</span>
          <span className="mt-3 block font-medium">{c.outcomes[0]}</span>
          <span className="mt-2 block font-mono text-xs leading-relaxed text-muted">{c.stack.slice(0, 5).join(" · ")}</span>
        </span>
        {cover && (
          <img
            src={thumb(cover.src)}
            alt=""
            width={640}
            height={Math.round((640 * cover.height) / cover.width)}
            loading="lazy"
            decoding="async"
            className="shot aspect-[16/10] w-full rounded-lg border border-rule bg-paper-2 object-cover object-top transition-transform duration-500 ease-out group-hover:-translate-y-1"
          />
        )}
      </a>
    </li>
  );
}

function Points({ points, moreLabel }: { points: string[]; moreLabel: string }) {
  const shown = points.slice(0, VISIBLE_POINTS);
  const hidden = points.slice(VISIBLE_POINTS);
  const item = (p: string) => (
    <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-signal">
      {p}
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
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12 lg:pb-14 lg:pt-16">
      <h1 id="hero-title" className="rise text-[clamp(2.9rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.045em]">
        Achref Ben Mehrez
      </h1>
      <p className="rise mt-5 text-[clamp(1.35rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.02em] [animation-delay:60ms]">
        {role}
        {scope && <span className="text-signal"> · {scope}</span>}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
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
        </div>

        <dl className="rise grid content-start gap-4 border-t border-ink pt-4 text-sm [animation-delay:180ms] sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <dt className="text-muted">{t.ui.basedIn}</dt>
            <dd className="font-medium">{t.experience[0].location}</dd>
          </div>
          <div>
            <dt className="text-muted">Email</dt>
            <dd>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center break-all font-medium underline decoration-signal decoration-2 underline-offset-4"
              >
                {site.email}
              </a>
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <dt className="text-muted">{t.ui.stackLabel}</dt>
            <dd>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {t.hero.focus.map((f) => (
                  <li key={f} className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-xs">
                    {f}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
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
        </ul>
      </div>
    </section>
  );
}
