import type { SacredText } from "@/types";

type SacredMarqueeProps = {
  hadith: SacredText;
  className?: string;
  size?: "default" | "compact";
  align?: "left" | "right";
};

export function SacredMarquee({
  hadith,
  className,
  size = "default",
  align = "left",
}: SacredMarqueeProps) {
  const compact = size === "compact";
  const rightAligned = align === "right";
  const copies = rightAligned ? 4 : 2;

  return (
    <div
      className={`sacred-banner overflow-hidden ${
        rightAligned ? "flex justify-end" : ""
      } ${className ?? ""}`}
      dir="ltr"
    >
      <div
        className={`flex w-max shrink-0 items-center ${
          rightAligned ? "sacred-banner-track-right" : "sacred-banner-track"
        }`}
      >
        {Array.from({ length: copies }, (_, copy) => (
          <div
            key={copy}
            aria-hidden={rightAligned ? (copy === copies - 1 ? undefined : "true") : copy === 1 ? "true" : undefined}
            className={`flex items-center whitespace-nowrap ${
              rightAligned
                ? compact
                  ? "flex-row-reverse gap-10 py-1 pl-10"
                  : "flex-row-reverse gap-14 py-2 pl-14"
                : compact
                  ? "gap-10 py-1 pr-10"
                  : "gap-14 py-2 pr-14"
            }`}
          >
            <span
              dir="rtl"
              lang="ar"
              className={`font-arabic leading-loose text-white ${
                compact ? "text-lg sm:text-2xl" : "text-4xl sm:text-5xl lg:text-6xl"
              }`}
            >
              {hadith.arabic}
            </span>
            <span
              className={`shrink-0 rotate-45 bg-brand-gold-light ${compact ? "size-1.5" : "size-2.5"}`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
