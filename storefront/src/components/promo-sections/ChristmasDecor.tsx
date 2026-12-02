// Shared Christmas decorations for the Christmas promo sections (the homepage
// hero and the /shop header), so both look the same. The animations live in
// globals.css (.xmas-twinkle, .xmas-swing) and stop under reduced motion.

// A four-point sparkle, as used on the Christmas ads.
const SPARKLE_PATH =
  "M12 0C12.6 6.6 17.4 11.4 24 12C17.4 12.6 12.6 17.4 12 24C11.4 17.4 6.6 12.6 0 12C6.6 11.4 11.4 6.6 12 0Z";

/** A twinkling sparkle, absolutely positioned by `className`. */
export function Sparkle({ className, delay }: { className: string; delay: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`xmas-twinkle pointer-events-none absolute ${className}`}
      style={{ animationDelay: delay }}
    >
      <path d={SPARKLE_PATH} fill="currentColor" />
    </svg>
  );
}

/** The "Christmas gift ideas" pill: outlined on navy, with a red sparkle. */
export function ChristmasPill({ className = "" }: { className?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] py-1.5 pl-3 pr-4 text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-sm ${className}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 text-cs-red">
        <path d={SPARKLE_PATH} fill="currentColor" />
      </svg>
      Christmas gift ideas
    </p>
  );
}

/** Red-and-white candy-cane stripe along the bottom edge of a navy band. */
export function CandyStripe() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2 sm:h-2.5"
      style={{
        backgroundImage: "repeating-linear-gradient(-45deg, #F70B28 0 12px, #ffffff 12px 24px)",
      }}
    />
  );
}
