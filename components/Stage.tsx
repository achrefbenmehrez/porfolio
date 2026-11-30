import type { CaseStudy } from "@/content";

export type Img = NonNullable<CaseStudy["images"]>[number];

export const isPortrait = (img: Img) => img.height > img.width;

type ShotProps = { img: Img; eager?: boolean; className?: string; decorative?: boolean };

/** A screenshot shown no wider than its real pixel width, so it never looks upscaled. */
export function Shot({ img, eager = false, className = "", decorative = false }: ShotProps) {
  return (
    <img
      src={img.src}
      alt={decorative ? "" : img.alt}
      width={img.width}
      height={img.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ maxWidth: `min(100%, ${img.width}px)` }}
      className={`shot block h-auto w-full min-w-0 rounded-lg border border-rule bg-paper shadow-[0_1px_2px_oklch(0.2_0.01_60/0.08),0_20px_40px_-24px_oklch(0.2_0.01_60/0.35)] ${className}`}
    />
  );
}

type StageProps = {
  images: Img[];
  eager?: boolean;
  tone?: "paper" | "wash";
  decorative?: boolean;
};

/**
 * Tinted ground for one to two screenshots. A desktop shot plus a phone shot overlap;
 * two phone shots sit side by side.
 */
export function Stage({ images, eager = false, tone = "paper", decorative = false }: StageProps) {
  const ground = tone === "wash" ? "bg-wash" : "bg-paper-2";
  const [main, second] = images;
  const allPortrait = images.every(isPortrait);

  return (
    <div className={`${ground} flex items-end justify-center gap-4 rounded-2xl p-5 sm:gap-6 sm:p-8 lg:p-12`}>
      {allPortrait ? (
        images.map((img, i) => (
          <Shot key={img.src} img={img} eager={eager && i === 0} decorative={decorative} className="max-w-[16rem]!" />
        ))
      ) : (
        <>
          <Shot img={main} eager={eager} decorative={decorative} />
          {second && isPortrait(second) && (
            <Shot
              img={second}
              decorative={decorative}
              className="-ml-12 hidden w-[24%]! max-w-[13rem]! shrink-0 sm:block lg:-ml-20"
            />
          )}
        </>
      )}
    </div>
  );
}
