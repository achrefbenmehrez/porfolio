type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
  /** Vertical rhythm: sections are not all the same height on purpose. */
  space?: "loose" | "normal" | "tight";
  /** "side": sticky heading in a left column. "wide": heading on top, content uses the full width. */
  layout?: "side" | "wide";
  /** Short line under a wide heading. */
  lead?: string;
};

const spacing = {
  loose: "py-16 lg:py-24",
  normal: "py-14 lg:py-20",
  tight: "py-12 lg:py-16",
};

const heading = "text-3xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-4xl";

export function Section({ id, title, children, space = "normal", layout = "side", lead }: Props) {
  const headingId = `${id}-title`;
  if (layout === "wide") {
    return (
      <section id={id} aria-labelledby={headingId} className={`mx-auto max-w-7xl scroll-mt-20 px-5 sm:px-8 ${spacing[space]} !pt-6 lg:!pt-8`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-ink pt-5">
          <h2 id={headingId} className={heading}>
            {title}
          </h2>
          {lead && <p className="text-muted">{lead}</p>}
        </div>
        <div className="mt-8 lg:mt-10">{children}</div>
      </section>
    );
  }
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`mx-auto grid max-w-7xl scroll-mt-20 gap-8 px-5 sm:px-8 lg:grid-cols-[15rem_1fr] lg:gap-12 ${spacing[space]}`}
    >
      <h2 id={headingId} className={`${heading} lg:sticky lg:top-24 lg:self-start`}>
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
