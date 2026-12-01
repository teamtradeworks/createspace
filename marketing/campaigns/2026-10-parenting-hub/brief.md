# Parenting Hub banner

## Summary

- **Campaign slug:** `2026-10-parenting-hub` (also the `utm_campaign` value)
- **Type:** Product
- **Audience:** Parents
- **Persona:** Parents of preschoolers reading Parenting Hub
- **Runs:** October 2026, ongoing. Banners carry no prices (decided 2026-10-21), so they don't go stale.
- **Owner:** Hayley
- **Status:** Draft

## The one thing

Your three-year-old can start coding before they can read, with no screen involved. Tap through to meet Tale-Bot Pro.

## Why a new banner

The live Parenting Hub banner (300 x 250, "Build. Play. Learn.") brought 2 visits according to PostHog. It sits on a white background, so it blends into the article page; the headline could belong to any toy shop; and there is no product name, price or button telling the parent what to do.

The replacement:

- **Navy ground** so it stands out against Parenting Hub's white pages.
- **"Coding before reading."**, the line that sold Tale-Bot best on Meta ("Screen-free coding" titles, ROAS 7.8; see `../2026-10-hero-kits/brief.md`).
- **The robot's face** in a white spotlight, so the product is recognisable at a glance.
- **A programme of arrow keys** above the headline, showing how it works without words.
- **Age, product name and an orange button**, so the parent knows it fits their child before clicking. No price on the banner (owner's call, 2026-10-21); the product page shows it.

## What we can say

| Claim | Value | Source | Checked |
|---|---|---|---|
| Tale-Bot Pro price | R 2,280 | Live product page (via hero-kits brief) | 2026-10-02 |
| Tale-Bot Pro age | Ages 3-6 | Live product page | 2026-10-02 |
| Screen-free coding | Button coding on the robot, no tablet or app | `assets/product/matatastudio-tale-bot-pro/content.md` | 2026-10-02 |
| Robot Master price | R 2,380 | Live product page (via hero-kits brief) | 2026-10-02 |
| Robot Master age | Ages 6-14 | Live product page | 2026-10-02 |
| Volcano kit price | R 350, in stock | Live product page JSON-LD | 2026-10-21 |
| Volcano kit age | Ages 8+ | Live product page; `assets/product/national-geographic-build-your-own-volcano/content.md` | 2026-10-21 |
| Volcano kit activity | Cast the volcano, paint it, then make it erupt (reusable) | `assets/product/national-geographic-build-your-own-volcano/content.md` | 2026-10-21 |
| Robot Master contents | 600+ pieces, 200+ robot models, drag-and-drop block coding in the app | `assets/product/makerzoid-robot-master-premium/content.md` | 2026-10-02 |

## Assets

| File | Size | Use |
|---|---|---|
| `exports/talebot-mpu.png` | 300 x 250 | Send to Parenting Hub as the MPU |
| `exports/talebot-mpu@2x.png` | 600 x 500 | Retina version, if their ad server accepts it |
| `exports/volcano-mpu.png` | 300 x 250 | **Recommended.** National Geographic Build Your Own Volcano: "Build it. Paint it. Erupt it!" |
| `exports/volcano-mpu@2x.png` | 600 x 500 | Retina version |
| `exports/makerzoid-mpu.png` | 300 x 250 | Makerzoid Robot Master Premium MPU: "600 pieces. 200 robots." |
| `exports/makerzoid-mpu@2x.png` | 600 x 500 | Retina version |

Image: `images/talebot-front-drawing.jpg`, cropped from `assets/product/matatastudio-tale-bot-pro/projects/tale-bot-drawing-front-view.png` (shows the white body; the earlier studio shot made it look grey). `images/volcano-boy-amazed.jpg` is cropped from `assets/product/national-geographic-build-your-own-volcano/lifestyle/kid-shocked-with-volcano-erupting.jpeg`. `images/makerzoid-walking-dinosaur.jpg` is from `assets/product/makerzoid-robot-master-premium/projects/walking-machines.png` (resized).

### Why the volcano leads

Chosen from every lifestyle photo across the range (238 photos, 67 products). A child's face showing a big reaction is what makes people stop on a banner, and this is the strongest one we have: wide eyes, open mouth, hands on head, with the product right in front of him. Other strong photos: toddlers laughing with Blockaroo foam blocks (ages 1+), and a child in the NASA astronaut helmet.

### Running order

Parenting Hub shows one banner a month, so the two run one after the other rather than side by side. Run the volcano banner first, then Tale-Bot or Makerzoid, and compare visits per impression in PostHog by `utm_content` (impressions from Parenting Hub). Seasonal demand differs between months, so treat one month each as a first read, not a verdict.

### Landing URLs

Tale-Bot: `https://www.thecreatespace.co.za/product/matatastudio-tale-bot-pro?utm_source=parentinghub&utm_medium=display&utm_campaign=2026-10-parenting-hub&utm_content=talebot-mpu`

Volcano: `https://www.thecreatespace.co.za/product/national-geographic-build-your-own-volcano?utm_source=parentinghub&utm_medium=display&utm_campaign=2026-10-parenting-hub&utm_content=volcano-mpu`

Makerzoid: `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=parentinghub&utm_medium=display&utm_campaign=2026-10-parenting-hub&utm_content=makerzoid-mpu`

Give Parenting Hub the link that matches the banner as the click-through URL.

## Open questions

- **Impressions.** Ask Parenting Hub how many impressions the old banner served. Two visits from 5,000 impressions is a normal display click rate (about 0.04%); two from 50,000 means the creative or the placement is the problem.
- **Tracking.** Confirm the old banner's click-through link carried UTM parameters. Without them, PostHog files the visits as referrals from parentinghub.co.za, or as direct, and the count may be understated.
- **National Geographic licensing.** The volcano banner uses the name in text only, with no National Geographic logo, but their lockup and imagery rules may still apply (see the hero-kits brief). Get it cleared before it runs.
- **Other sizes.** If Parenting Hub also sells 728 x 90 or 300 x 600 slots, adapt this banner rather than starting over.
