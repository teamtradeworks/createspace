// Rotating homepage promo strip (PromoBand), and the header's promotion pill.
//
// The strip cycles through these in order (first entry shows first) — via the
// left/right arrows and a gentle auto-advance. Add, remove, or reorder freely;
// empty the array to hide the strip. Keep each message to one line + one CTA;
// the strip truncates rather than wraps, so lead with the words that matter.
// `badge` renders as a striking red attention badge (use for sales); `eyebrow`
// is the quieter navy pill. Discounts are copy — update them here.
//
// `heading` is either a plain string, or an array of segments where any segment
// can be an inline link: `["Save on ", { text: "robots", href: "/shop" }, "!"]`.
// Inline links render underlined within the single-line heading.
//
// `startsAt` and `endsAt` ("YYYY-MM-DD") bound a promo in South Africa
// (UTC+2): it appears from the START of `startsAt` and stays through the END
// of `endsAt`, then drops out automatically — no code change needed when a
// sale begins or lapses. Keep any date mentioned in the copy in sync with them.
//
// `navLabel` also features the promo in the header nav, as a yellow pill with
// that label (the promo's name, e.g. "Black Friday Sale") linking to the CTA,
// for exactly as long as the promo is live. Set it on real promotions only;
// with none live, the nav has no pill at all. If several are live at once, the
// first in this list wins. Keep it to 19 characters or fewer (a test checks):
// any longer and it crowds the desktop bar at 1024px.
//
// `sections` swaps whole page sections for custom promo versions while the
// promo is live, e.g. `sections: { homeHero: "black-friday-home-hero" }`.
// Each value is the id of a section registered in
// components/promo-sections/registry.ts (the ids are listed below). Outside the
// promo's dates, or for any slot left out, the page shows its default section,
// unchanged. If several live promos fill the same slot, the first in this list
// wins. See components/promo-sections/README.md before building a new one.
//
// A `cta.href` of "#subscribe" opens the newsletter sign-up popup instead of
// navigating.

// Page slots a promo can take over, and the ids of the custom sections that can
// fill each one. Add an id here when you register a new section.
export const PROMO_SECTION_IDS = {
  /** The homepage hero (default: components/Hero.tsx). */
  homeHero: ["black-friday-home-hero", "christmas-home-hero"],
  /** The header band on /shop (default: components/ShopHeader.tsx). */
  shopHeader: ["black-friday-shop-header", "christmas-shop-header"],
} as const satisfies Record<string, readonly string[]>;

export type PromoSlot = keyof typeof PROMO_SECTION_IDS;
export type PromoSectionId<S extends PromoSlot> = (typeof PROMO_SECTION_IDS)[S][number];
export type PromoSections = { [S in PromoSlot]?: PromoSectionId<S> };

export type PromoSegment = string | { text: string; href: string };

export type Promo = {
  badge?: string;
  eyebrow?: string;
  heading: string | PromoSegment[];
  body?: string;
  cta: { label: string; href: string };
  startsAt?: string;
  endsAt?: string;
  navLabel?: string;
  sections?: PromoSections;
};

export type NavPromo = { label: string; href: string };

// Whether a promo is live at `now`. Missing dates leave that side open: a
// promo with neither is always on. `startsAt` begins at 00:00 SAST that day;
// `endsAt` lasts through 23:59:59 SAST on that day.
export function isPromoActive(promo: Promo, now: Date): boolean {
  if (promo.startsAt && now < new Date(`${promo.startsAt}T00:00:00+02:00`)) return false;
  if (promo.endsAt && now > new Date(`${promo.endsAt}T23:59:59+02:00`)) return false;
  return true;
}

export function activePromos(now: Date = new Date()): Promo[] {
  return PROMOS.filter((promo) => isPromoActive(promo, now));
}

// The promotion the header nav should feature right now, if any.
export function activeNavPromo(now: Date = new Date(), promos: Promo[] = PROMOS): NavPromo | null {
  const promo = promos.find((p) => p.navLabel && isPromoActive(p, now));
  return promo?.navLabel ? { label: promo.navLabel, href: promo.cta.href } : null;
}

// The live promo that takes over `slot`, and the id of its section, if any.
// Null means the page shows its default section.
export function activePromoSection<S extends PromoSlot>(
  slot: S,
  now: Date = new Date(),
  promos: Promo[] = PROMOS,
): { promo: Promo; id: PromoSectionId<S> } | null {
  for (const promo of promos) {
    const id = promo.sections?.[slot];
    if (id && isPromoActive(promo, now)) return { promo, id: id as PromoSectionId<S> };
  }
  return null;
}

// Last day to order for delivery before Christmas. The order-by line on the
// Christmas homepage hero, /shop header and cart shows through 23:59 SAST on
// this day, then drops out. Keep the Christmas entries below in step with it.
export const CHRISTMAS_LAST_ORDER_DAY = "2026-12-17";

export function beforeChristmasLastOrder(now: Date = new Date()): boolean {
  return now <= new Date(`${CHRISTMAS_LAST_ORDER_DAY}T23:59:59+02:00`);
}

export const PROMOS: Promo[] = [
  // Christmas, in two parts: until CHRISTMAS_LAST_ORDER_DAY the strip also
  // says when to order by; from the day after it runs without that line.
  {
    eyebrow: "CHRISTMAS",
    heading: "Gifts they'll still be playing with in January.",
    body: "Last orders on the 17th for Christmas delivery.",
    cta: { label: "Shop STEM gifts", href: "/shop" },
    startsAt: "2026-12-01",
    endsAt: "2026-12-17",
    sections: { homeHero: "christmas-home-hero", shopHeader: "christmas-shop-header" },
  },
  {
    eyebrow: "CHRISTMAS",
    heading: "Gifts they'll still be playing with in January.",
    cta: { label: "Shop STEM gifts", href: "/shop" },
    startsAt: "2026-12-18",
    endsAt: "2026-12-25",
    sections: { homeHero: "christmas-home-hero", shopHeader: "christmas-shop-header" },
  },
  {
    badge: "Black Friday Sale",
    heading: "Up to 20% off robots, science kits and more.",
    body: "Ends 30 November.",
    cta: { label: "Shop the sale", href: "/shop?sale=true" },
    startsAt: "2026-11-19",
    endsAt: "2026-11-30",
    navLabel: "Black Friday Sale",
    sections: { homeHero: "black-friday-home-hero", shopHeader: "black-friday-shop-header" },
  },
  {
    badge: "School Holiday Sale",
    heading: "20% off selected products.",
    body: "Ends 30 September.",
    cta: { label: "Shop the sale", href: "/shop?sale=true" },
    startsAt: "2026-09-16",
    endsAt: "2026-09-30",
    navLabel: "School Holiday Sale",
  },
  {
    eyebrow: "NEWSLETTER",
    heading: "Be the first to hear about deals, new kits and STEM ideas.",
    body: "Sign up for our newsletter.",
    cta: { label: "Sign up for our newsletter", href: "#subscribe" },
  },
];
