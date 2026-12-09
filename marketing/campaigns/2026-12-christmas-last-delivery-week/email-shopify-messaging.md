# Christmas last delivery week: Shopify Messaging build sheet

Built only from Shopify Messaging sections (Header, Image, Text, Button, Product, Footer), each with its own background colour. Short on purpose: one hero, three brand bands of two products each, one delivery strip. Preview: `email-preview.html`.

- **Send:** Monday 14 December 2026, morning
- **Last order date for Christmas delivery:** Thursday 17 December 2026. CREATESPACE sends the last orders out on Friday 18 December (decided 9 December; not a cut-off confirmed with The Courier Guy)
- **Wednesday 16 December** is a public holiday (Day of Reconciliation)

## Email settings

| Field | Value |
|---|---|
| Subject | Christmas morning, sorted: order by Thursday |
| Preview text | Order by Thursday 17 December. Robots, magnetic builders and circuit kits, all in stock. |

## Colours

| Name | Hex | Used for |
|---|---|---|
| Navy | `#0C1446` | Header, hero, intro, first button, footer |
| Orange | `#FF8B00` | Button, with navy text |
| Yellow | `#FFD500` | Delivery strip |
| Green tint | `#EAF8D4` | Band 1: Blockaroo |
| Blue tint | `#DCF4FD` | Band 2: Makerzoid |
| Yellow tint | `#FFF4BF` | Band 3: Snap Circuits |

A Text section and the Product section under it share the same colour, so each pair reads as one band.

## Sections, top to bottom

| # | Section | Background | Content |
|---|---|---|---|
| 1 | Header | Navy | Logo for dark backgrounds (`marketing/creative/kit/logo/logo-on-navy.png`) |
| 2 | Image | Navy | `exports/email-hero.png` (1200 x 800). Alt: "Christmas morning, sorted. Order by Thursday 17 December." Links to `/shop` |
| 3 | Text | Navy, white text, centred | Order on **Thursday 17 December** to receive it before Christmas. |
| 4 | Button | Navy | "Shop Christmas gifts", orange with navy text, to `/shop` |
| 5 | Text | Green tint | Small label "AGES 3 TO 6 · BLOCKAROO", heading "Soft magnetic blocks that always click" |
| 6 | Product | Green tint | Blockaroo Magnetic Foam Builders - Robot, Blockaroo Magnetic Foam Builders - Castle. 2 per row |
| 7 | Text | Blue tint | "AGES 5 TO 14 · MAKERZOID", heading "Build a robot, then make it move" |
| 8 | Product | Blue tint | Makerzoid Smart Robot, Makerzoid Robot Master Premium |
| 9 | Text | Yellow tint | "AGES 8 TO 14 · SNAP CIRCUITS", heading "Real electronics, no soldering" |
| 10 | Product | Yellow tint | Snap Circuits My Home, Snap Circuits Classic 300 |
| 11 | Text | Yellow, centred | **Free delivery on orders over R 1,500** / Makerzoid and Snap Circuits need batteries, so add them to your cart. |
| 12 | Text | White | Merry Christmas, / **The CREATESPACE Team** |
| 13 | Footer | Navy | Unchanged |

Add `?utm_source=shopify-email&utm_medium=email&utm_campaign=2026-12-christmas-last-delivery-week` to links you type in yourself (sections 2 and 4).

## Products (checked in Shopify on 9 December 2026, all in stock)

| Product | Price | Age |
|---|---|---|
| Blockaroo Magnetic Foam Builders - Robot | R 500 | 3 to 6 |
| Blockaroo Magnetic Foam Builders - Castle | R 1,500 | 3 to 6 |
| Makerzoid Smart Robot | R 980 | 5 to 8 |
| Makerzoid Robot Master Premium | R 2,380 | 6 to 14 |
| Snap Circuits My Home | R 2,000 | 8 to 14 |
| Snap Circuits Classic 300 | R 2,500 | 8 to 14 |

**Why these.** Each band has a cheaper and a bigger gift, so there's something at every budget from R 500 to R 2,500. The Castle and both Snap Circuits kits reach free delivery on their own. Snap Circuits Beginner and Explorer Junior are sold out; Snap Circuits Arcade was left out to keep the email short (swap it for Classic 300 if Arcade stock needs to move).

**Check on the morning of sending** that all six still show as in stock. If one has sold out, swap it for another kit from the same brand.

## Facts used

| Claim | Source |
|---|---|
| Free delivery over R 1,500 | `storefront/src/config/site.json` |
| Blockaroo magnets always attract, never repel | `assets/product/blockaroo-magnetic-foam-builders-*/content.md` |
| Makerzoid and Snap Circuits need batteries, not included | Shopify `custom.batteries_required` / `custom.batteries_included` |
| Snap Circuits needs no soldering or tools | `assets/product/snap-circuits-*/content.md` |
