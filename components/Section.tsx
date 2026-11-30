type Props = { id: string; index: string; title: string; children: React.ReactNode };

export function Section({ id, index, title, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto grid max-w-7xl scroll-mt-4 gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[14rem_1fr] lg:py-24"
    >
      <h2 id={headingId} className="text-3xl font-bold tracking-tight lg:sticky lg:top-8 lg:self-start lg:text-2xl">
        <span aria-hidden="true" className="mb-2 block font-mono text-sm font-normal text-signal">
          {index}
        </span>
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
