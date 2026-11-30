type Props = {
  id: string;
  title: string;
  children: React.ReactNode;
  /** Vertical rhythm: sections are not all the same height on purpose. */
  space?: "loose" | "normal" | "tight";
};

const spacing = {
  loose: "py-16 lg:py-28",
  normal: "py-14 lg:py-20",
  tight: "py-12 lg:py-16",
};

export function Section({ id, title, children, space = "normal" }: Props) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`mx-auto grid max-w-7xl scroll-mt-20 gap-8 px-5 sm:px-8 lg:grid-cols-[15rem_1fr] lg:gap-12 ${spacing[space]}`}
    >
      <h2
        id={headingId}
        className="text-3xl font-bold leading-[1.05] tracking-[-0.03em] lg:sticky lg:top-24 lg:self-start lg:text-4xl"
      >
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
