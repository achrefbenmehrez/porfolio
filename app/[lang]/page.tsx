import type { Metadata } from "next";
import { alternates, caseSlugs, getContent, type Content, type Locale } from "@/content";
import { site } from "@/content/site";
import { Section } from "@/components/Section";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang, "/") };
}

// Home thumbnails: 640px copies made next to each image (see README, "Images").
const thumb = (src: string) => src.replace(/\.webp$/, "-640.webp");

function personJsonLd(t: Content) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Lead Engineer & IT Team Lead",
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(t)).replace(/</g, "\\u003c") }}
      />

      <Hero lang={lang} t={t} />

      <Section id="work" index="01" title={t.ui.sections.work}>
        <ol className="border-t border-rule">
          {caseSlugs.map((slug, i) => {
            const c = t.cases[slug];
            const cover = c.images?.[0];
            return (
              <li key={slug} className="border-b border-rule">
                <a
                  href={`/${lang}/work/${slug}/`}
                  className="group grid gap-x-8 gap-y-4 py-8 sm:grid-cols-[3rem_1fr] lg:grid-cols-[3rem_1fr_22rem] lg:items-center"
                >
                  <span aria-hidden="true" className="font-mono text-sm text-muted sm:pt-1.5 lg:self-start lg:pt-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-2xl font-semibold tracking-tight sm:text-3xl">
                      <span className="decoration-signal decoration-2 underline-offset-[6px] group-hover:underline">
                        {c.name}
                      </span>
                      <span className="text-muted">: {c.tagline}</span>
                    </span>
                    <span className="mt-2 block max-w-[62ch] text-muted">{c.summary}</span>
                    <span className="mt-3 block font-mono text-xs leading-relaxed text-muted">
                      {c.context} · {c.stack.slice(0, 5).join(" · ")}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-signal">
                      {t.ui.readCase}
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </span>
                  {cover && (
                    <img
                      src={thumb(cover.src)}
                      alt=""
                      width={640}
                      height={Math.round((640 * cover.height) / cover.width)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full rounded-md border border-rule bg-paper-2 object-cover object-top transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:col-start-2 lg:col-start-auto"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="experience" index="02" title={t.ui.sections.experience}>
        <ol className="space-y-12">
          {t.experience.map((job) => (
            <li key={`${job.title}-${job.dates}`} className="grid gap-x-8 gap-y-2 md:grid-cols-[11rem_1fr]">
              <p className="font-mono text-sm text-muted md:pt-1">{job.dates}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{job.title}</h3>
                <p className="text-muted">
                  {job.employer} · {job.location}
                </p>
                <ul className="mt-4 max-w-[70ch] space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-signal">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" index="03" title={t.ui.sections.skills}>
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
          {t.skills.map((s) => (
            <div key={s.group}>
              <dt className="font-semibold">{s.group}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" index="04" title={`${t.ui.sections.education} & ${t.ui.sections.languages}`}>
        <div className="grid gap-10 md:grid-cols-2">
          <ul className="space-y-5">
            {t.education.map((e) => (
              <li key={e.degree}>
                <p className="font-semibold">{e.degree}</p>
                <p className="text-muted">
                  {e.school} · <span className="font-mono text-sm">{e.dates}</span>
                </p>
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-rule border-y border-rule">
            {t.languages.map((l) => (
              <li key={l.name} className="flex justify-between py-2.5">
                <span>{l.name}</span>
                <span className="font-mono text-sm text-muted">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Contact lang={lang} t={t} />
    </>
  );
}

function Hero({ lang, t }: { lang: Locale; t: Content }) {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-14 lg:pb-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:items-end">
        <div>
          <p className="rise font-mono text-sm text-signal">{t.hero.role}</p>
          <h1
            id="hero-title"
            className="rise mt-4 text-[clamp(3rem,11vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.045em] [animation-delay:60ms]"
          >
            Achref
            <br />
            Ben Mehrez
          </h1>
          <div className="rise mt-8 max-w-[62ch] space-y-3 text-lg leading-relaxed [animation-delay:120ms] sm:text-xl">
            <p>{t.hero.summary[0]}</p>
            <p className="text-muted">{t.hero.summary[1]}</p>
          </div>
          <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:180ms]">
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

        <dl className="rise grid gap-4 border-t border-ink pt-4 text-sm [animation-delay:240ms] sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <dt className="text-muted">{t.ui.basedIn}</dt>
            <dd className="font-medium">{t.experience[0].location}</dd>
          </div>
          <div>
            <dt className="text-muted">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="break-all font-medium underline decoration-signal decoration-2 underline-offset-4">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">{t.ui.stackLabel}</dt>
            <dd>
              <ul className="mt-1 flex flex-wrap gap-1.5">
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
    <section id="contact" aria-labelledby="contact-title" className="on-signal mt-8 scroll-mt-4 bg-signal text-on-signal">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="contact-title" className="font-mono text-sm">
          05 · {t.ui.sections.contact}
        </h2>
        <p className="mt-6 max-w-[40ch] text-xl sm:text-2xl">{t.ui.contactLead}</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-8 inline-block break-all text-[clamp(1.6rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.03em] underline decoration-2 underline-offset-[0.15em] hover:decoration-4"
        >
          {site.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} rel="me noopener" target="_blank" className="underline-offset-4 hover:underline">
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
          <li>
            <a href={site.cv[lang]} download className="underline-offset-4 hover:underline">
              {t.ui.downloadCv}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
