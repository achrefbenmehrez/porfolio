import type { ExtLink } from "@/content/types";

/** Row of outbound links (live sites, app stores). */
export function ExtLinks({ links, className = "" }: { links?: ExtLink[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1 text-sm ${className}`}>
      {links.map((l) => (
        <li key={l.url}>
          <a
            href={l.url}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center font-semibold text-signal underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {l.label}&nbsp;<span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
