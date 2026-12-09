// Shared Christmas decorations for the Christmas promo sections (the homepage
// hero and the /shop header), so both look the same. The animations live in
// globals.css (.xmas-twinkle, .xmas-swing) and stop under reduced motion.

import { beforeChristmasLastOrder } from "@/config/promo";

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

/**
 * A "From Santa" gift tag above the heading: a white paper tag, tilted
 * slightly, with a red-and-white twine looped through its punched hole, a
 * little decorated Christmas tree, and "To: Future inventors / From: Santa".
 */
export function ChristmasKicker({ className = "" }: { className?: string }) {
  return (
    <div className={`flex ${className}`}>
      <div className="relative inline-flex -rotate-3">
        {/* Twine through the hole, curled into a loop */}
        <svg
          viewBox="0 0 64 56"
          aria-hidden="true"
          className="pointer-events-none absolute -left-[38px] top-[calc(50%-44px)] h-14 w-16 overflow-visible"
        >
          <path
            d="M60 44C50 50 34 48 30 36C26 24 36 12 46 16C55 20 52 31 43 31C36 31 34 24 38 20"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M60 44C50 50 34 48 30 36C26 24 36 12 46 16C55 20 52 31 43 31C36 31 34 24 38 20"
            fill="none"
            stroke="#F70B28"
            strokeWidth="3"
            strokeDasharray="3 4"
          />
        </svg>
        {/* The tag. Its shape is drawn in SVG (a rectangle plus a notched
            left end) rather than cut with clip-path, so the edges stay
            smooth once the tag is rotated. */}
        <div className="relative flex items-center gap-2.5 py-2 pl-10 pr-5 text-navy sm:gap-3 sm:pr-6">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full overflow-hidden drop-shadow-[0_5px_6px_rgba(0,0,0,0.35)]"
          >
            <rect x="19" y="0" width="100%" height="100%" fill="#ffffff" />
            <svg width="20" height="100%" viewBox="0 0 20 100" preserveAspectRatio="none">
              <polygon points="20,0 0,50 20,100" fill="#ffffff" />
            </svg>
          </svg>
          <span
            aria-hidden="true"
            className="absolute left-4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-[2.5px] border-cs-red bg-navy"
          />
          <ChristmasTree className="relative h-9 w-auto shrink-0 sm:h-11" />
          <p className="relative leading-tight">
            <span className="block text-xs text-navy/70 sm:text-sm">To: Future inventors</span>
            <span className="block text-base font-semibold sm:text-lg">
              From: <span className="text-cs-red">Santa</span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

/** A little Christmas tree in the brand's outlined illustration style. */
function ChristmasTree({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 44 56" aria-hidden="true" className={className}>
      <rect x="18.5" y="44" width="7" height="8" rx="1" fill="#0C1446" />
      <path
        d="M22 8L33 22H28L37 33H31L41 45H3L13 33H7L16 22H11Z"
        fill="#93DB21"
        stroke="#0C1446"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 30.5C19 33 26 33 31 29M10 41C17 44 28 44 35 39" fill="none" stroke="#0C1446" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="18" cy="24" r="2.6" fill="#F70B28" stroke="#0C1446" strokeWidth="1.2" />
      <circle cx="27" cy="34" r="2.6" fill="#ffffff" stroke="#0C1446" strokeWidth="1.2" />
      <circle cx="15" cy="38" r="2.6" fill="#F70B28" stroke="#0C1446" strokeWidth="1.2" />
      <circle cx="31" cy="42" r="2.6" fill="#F70B28" stroke="#0C1446" strokeWidth="1.2" />
      <circle cx="21" cy="40" r="2.2" fill="#3CC7F7" stroke="#0C1446" strokeWidth="1.2" />
      <path d={SPARKLE_PATH} transform="translate(15.5 0) scale(0.54)" fill="#FFD500" stroke="#0C1446" strokeWidth="2" />
    </svg>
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

/**
 * "Last orders on the 17th for Christmas delivery." with a red gift
 * icon, for the navy Christmas headers. Renders nothing after the last order
 * date, so it drops out without a code change.
 */
export function OrderByLine({ className = "" }: { className?: string }) {
  if (!beforeChristmasLastOrder()) return null;
  return (
    <p className={`flex items-center gap-2 text-base font-semibold text-white ${className}`}>
      <svg
        className="h-5 w-5 shrink-0 text-cs-red"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v13m0-13V6a2 2 0 1 1 2 2h-2Zm0 0V5.5A2.5 2.5 0 1 0 9.5 8H12Zm-7 4h14M5 12a2 2 0 1 1 0-4h14a2 2 0 1 1 0 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"
        />
      </svg>
      <span>
        Last orders on the <span className="text-cs-yellow">17th</span> for Christmas delivery.
      </span>
    </p>
  );
}
