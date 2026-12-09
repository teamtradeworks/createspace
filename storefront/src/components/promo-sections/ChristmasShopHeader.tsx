import Link from "next/link";
import { CandyStripe, ChristmasKicker, OrderByLine, Sparkle } from "@/components/promo-sections/ChristmasDecor";

// Christmas header band for /shop (promo section id "christmas-shop-header").
// Shown in place of the default <ShopHeader /> only while the "Christmas"
// promo is live (see config/promo.ts). It is the everyday shop header (the
// shared PageHeader's navy, blue glow, breadcrumb, headline, subtitle and
// orbiting illustrations) with the same light festive touches as the
// Christmas homepage hero: the "From Santa" gift tag, a couple of
// sparkles and the red-and-white candy-cane stripe along the bottom edge. No
// baubles. Until the last order date it adds the order-by line under the
// subtitle (one line taller); after that it is the same height as the
// everyday header.
export default function ChristmasShopHeader() {
  return (
    <header className="relative isolate overflow-hidden bg-navy text-white">
      {/* Soft colour glow, as in PageHeader */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-1/2 -z-10 h-[130%] w-[55%] -translate-y-1/2 rounded-full bg-cs-blue/20 blur-3xl"
      />
      <Sparkle className="right-[30%] top-[18%] hidden w-4 text-cs-yellow sm:block" delay="0s" />
      <Sparkle className="bottom-[22%] right-[8%] w-3 text-white lg:w-4" delay="1.4s" />
      <Sparkle className="right-[18%] top-[56%] hidden w-3 text-cs-blue lg:block" delay="0.7s" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <nav className="mb-5 flex text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-white">Shop</span>
        </nav>
        <ChristmasKicker className="mb-4" />
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl">
          STEM kits for <span className="text-cs-orange">curious kids</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
          From first circuits to advanced coding, sorted by age and skill.
        </p>
        <OrderByLine className="mt-4" />
      </div>
      {/* Orbiting brand illustrations, as in PageHeader */}
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG */}
      <img
        src="/images/illustrations/planet-1.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-6 w-14 sm:w-16 lg:right-16 lg:top-8 lg:w-20"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG */}
      <img
        src="/images/illustrations/atom-1.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-40 hidden w-10 opacity-50 sm:block lg:right-52 lg:w-12"
      />
      <CandyStripe />
    </header>
  );
}
