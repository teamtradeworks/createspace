import TrackedLink from "@/components/TrackedLink";
import HeroCutout from "@/components/HeroCutout";
import type { PromoSectionProps } from "@/components/promo-sections/types";
import { CandyStripe, ChristmasKicker, OrderByLine, Sparkle } from "@/components/promo-sections/ChristmasDecor";

// Christmas homepage hero (promo section id "christmas-home-hero"). Shown in
// place of the default <Hero /> only while the "Christmas" promo is live (see
// config/promo.ts). It is the everyday hero with a festive dressing: the same
// heading, copy, astronaut and glows, plus a "From Santa" gift tag, the
// two planets and a green-and-white striped bauble hung on strings,
// twinkling sparkles and a red-and-white candy-cane stripe along the bottom
// edge. Until the last order date it also says when to order by for
// delivery before Christmas (<OrderByLine />), which drops out on its own.

// A brand planet hung like a bauble: a grey cap, and a string that rises out of
// the hero and fades out. The whole thing swings gently from a point far above.
function Bauble({
  src,
  className,
  imgClassName = "",
  delay,
  children,
}: {
  src?: string;
  className: string;
  imgClassName?: string;
  delay: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={`xmas-swing pointer-events-none absolute ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="absolute bottom-full left-1/2 mb-[0.4rem] h-10 w-px -translate-x-1/2 bg-gradient-to-t from-white/50 to-transparent sm:h-16 lg:h-72" />
      <span className="absolute bottom-full left-1/2 h-2 w-3 -translate-x-1/2 translate-y-0.5 rounded-t-sm bg-cs-grey shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] lg:h-2.5 lg:w-4" />
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG
        <img src={src} alt="" className={`w-full ${imgClassName}`} />
      ) : (
        children
      )}
    </div>
  );
}

// A green bauble with white stripes.
function StripedBauble() {
  return (
    <svg viewBox="0 0 40 40" className="w-full" aria-hidden="true">
      <defs>
        <clipPath id="xmas-bauble-clip">
          <circle cx="20" cy="20" r="18" />
        </clipPath>
      </defs>
      <circle cx="20" cy="20" r="18" fill="#93DB21" />
      <g clipPath="url(#xmas-bauble-clip)" fill="#ffffff">
        <rect x="-10" y="6" width="60" height="5" transform="rotate(-25 20 20)" />
        <rect x="-10" y="17.5" width="60" height="5" transform="rotate(-25 20 20)" />
        <rect x="-10" y="29" width="60" height="5" transform="rotate(-25 20 20)" />
      </g>
      <ellipse cx="13" cy="12" rx="4" ry="2.5" fill="#ffffff" opacity="0.45" transform="rotate(-35 13 12)" />
      <circle cx="20" cy="20" r="18" fill="none" stroke="#0C1446" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

export default function ChristmasHomeHero({ promo }: PromoSectionProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Sparkles across the navy, kept clear of the copy. */}
      <Sparkle className="right-[6%] top-[12%] w-5 text-cs-yellow lg:w-6" delay="0s" />
      <Sparkle className="right-[42%] top-[8%] hidden w-3 text-white lg:block" delay="1.2s" />
      <Sparkle className="bottom-[14%] right-[4%] w-4 text-cs-blue" delay="0.6s" />
      <Sparkle className="bottom-[30%] right-[44%] hidden w-4 text-white lg:block" delay="1.8s" />
      <Sparkle className="left-[46%] top-[6%] hidden w-2.5 text-cs-yellow sm:block lg:hidden" delay="0.9s" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Copy: the everyday hero, with the Christmas kicker above it. */}
          <div className="max-w-xl py-8 lg:py-14 animate-fade-up">
            <ChristmasKicker className="mb-5" />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-balance">
              Build. <span className="text-cs-orange">Play.</span>{" "}
              <span className="text-cs-blue">Learn.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white leading-relaxed">
              Robotics, coding and science kits that teach through play.{" "}
              <span className="text-white/60">
                Inspiring tomorrow&apos;s engineers, inventors, doctors and scientists.
              </span>
            </p>
            <OrderByLine className="mt-5" />
            <div className="mt-8 flex flex-wrap gap-4">
              <TrackedLink
                href={promo.cta.href}
                event="home_page_hero_cta_clicked"
                eventProps={{ cta: "shop" }}
                className="inline-flex items-center px-8 py-4 bg-cs-orange hover:bg-cs-orange/90 active:translate-y-px text-white rounded-lg font-semibold transition-all"
              >
                {promo.cta.label}
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </TrackedLink>
              <TrackedLink
                href="/education"
                event="home_page_hero_cta_clicked"
                eventProps={{ cta: "schools" }}
                className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-white border border-white/30 hover:bg-white/10 active:translate-y-px transition-all"
              >
                For schools
              </TrackedLink>
            </div>
          </div>

          {/* Astronaut cutout with its glows, as in the default hero (see
              Hero.tsx for why the wrapper is `isolate`). The planets hang as
              baubles in the spots where they usually orbit. */}
          <div className="flex justify-center self-end lg:justify-end">
            <div className="relative isolate lg:-translate-x-8 lg:translate-y-4">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[115%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cs-blue/25 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[38%] -z-10 h-[75%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cs-purple/20 blur-3xl"
              />
              <Bauble
                src="/images/illustrations/planet-1.svg"
                className="-left-5 top-6 w-16 sm:w-20 lg:-left-10 lg:top-10 lg:w-24"
                delay="0s"
              />
              <Bauble
                src="/images/illustrations/planet-2.svg"
                className="-right-3 top-2 w-10 sm:w-12 lg:-right-6 lg:top-3 lg:w-16"
                imgClassName="rotate-90"
                delay="-2s"
              />
              <Bauble
                className="-right-10 top-[34%] w-8 sm:-right-12 sm:w-9 lg:-right-16 lg:w-11"
                delay="-4s"
              >
                <StripedBauble />
              </Bauble>
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG */}
              <img
                src="/images/illustrations/atom-1.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 bottom-20 w-10 opacity-60 lg:-left-6 lg:bottom-24 lg:w-14"
              />
              <Sparkle className="-left-1 top-[42%] w-3 text-white lg:-left-4 lg:w-4" delay="2.4s" />
              <HeroCutout />
            </div>
          </div>
        </div>
      </div>
      <CandyStripe />
    </section>
  );
}
