# Christmas gift guide

## Summary

- **Campaign slug:** `2026-12-christmas-gift-guide` (also the `utm_campaign` value)
- **Type:** Product (three kits shown together as a gift guide)
- **Audience:** Parents
- **Persona:** Parents buying a Christmas gift for their own child, ages 6 to 14 (the ad itself doesn't state an overall age range, so it doesn't suggest we only stock those ages) (`assets/brand/brand-strategy.md`)
- **Runs:** 1 December 2026 to about 18 December 2026, so orders arrive before Christmas
- **Owner:** Hayley
- **Status:** Approved (2026-11-09)

## The one thing

These are gifts your child will still be playing with in January, long after the wrapping paper is gone. No sale and no discount: the ad shows the kits, their ages and why each one keeps going.

Builds on the "A gift they actually use" angle (Google ROAS 5.55) and the gift-tag concept in `2026-10-hero-kits`.

## Subject

**Product(s):**

| Product | Shopify handle | Price | Ages | Why it lasts past Christmas Day | Research notes |
|---|---|---|---|---|---|
| Makerzoid Robot Master Premium | `makerzoid-robot-master-premium` | R 2,380 | 6-14 | 600+ pieces, 200+ robot models, 47 video lessons | `assets/product/makerzoid-robot-master-premium/content.md` |
| Snap Circuits Explorer Junior | `snap-circuits-explorer-junior` | R 1,350 | 8-12 | 101 projects (doorbell, burglar alarm, AM radio); snap together, no soldering | `assets/product/snap-circuits-explorer-junior/content.md` |
| MatataStudio VinciBot Coding Robot Set | `matatastudio-vincibot-coding-robot-set` | R 2,550 | 8-12 | Codes with blocks or Python; 8 sensors; 75 activity cards plus an 18-challenge booklet | `assets/product/matatastudio-vincibot-coding-robot-set/content.md` |

Price span: R 1,350 to R 2,550. All three were in stock on 2026-11-09.

Cut from five kits to three on 2026-11-09 (Hayley: too much copy), then Tale-Bot Pro (3-6) swapped for VinciBot so all three suit a similar age group (6 to 14). Light-Up Air Rockets and Tale-Bot Pro were dropped; the Glow-in-the-Dark Human Body was out of stock.

## What we can say

| Claim | Value | Source | Checked |
|---|---|---|---|
| Prices and stock | As in the Subject table | Live product page JSON-LD (Shopify MCP was unavailable) | 2026-11-09 |
| Ages | As in the Subject table | Age badge on the live product page (`custom.minimum_age` / `maximum_age`) | 2026-11-09 |
| Ages 6 to 14 across the three | Robot Master 6-14; Snap Circuits and VinciBot 8-12 | Same | 2026-11-09 |
| VinciBot coding | Block coding and Python; 8 sensors; 75 activity cards and 18 challenges | `content.md` | 2026-11-09 |
| Robot Master contents | 600+ pieces, 200+ robot models, 47 video lessons | `content.md` | 2026-11-09 |
| Explorer Junior projects | 101 projects including a burglar alarm, 30 parts, no soldering or tools | `content.md` | 2026-11-09 |
| Delivery | Free over R 1,500; otherwise R 140; 1-3 days, The Courier Guy | `storefront/src/config/site.json` | 2026-11-09 |

**Not claiming:** any discount or sale (there isn't one); "arrives before Christmas" or a last order date (not confirmed, see Open questions); "bestseller", ratings or customer counts; next-day delivery; that most toys are forgotten (no data).

## Assets

| File | Canvas | Channel | Landing URL (with UTMs) | Link checked |
|---|---|---|---|---|
| `feed-portrait.html` | `meta-portrait` | Meta feed (lead asset) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-portrait` | 200 OK 2026-11-09 |
| `feed-square.html` | `meta-square` | Meta feed | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-square` | 200 OK 2026-11-09 |
| `story.html` | `meta-story` | Meta stories | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=story` | 200 OK 2026-11-09 |
| `feed-portrait-january.html` | `meta-portrait` | Meta feed (January calendar version) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-portrait-january` | 200 OK 2026-11-19 |
| `feed-square-january.html` | `meta-square` | Meta feed (January calendar version) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-square-january` | 200 OK 2026-11-19 |
| `story-january.html` | `meta-story` | Meta stories (January calendar version) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=story-january` | 200 OK 2026-11-19 |
| `feed-portrait-robot-master.html` | `meta-portrait` | Meta feed (single-kit option, added 2026-11-19) | `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-portrait-robot-master` | Not yet checked |
| `feed-square-robot-master.html` | `meta-square` | Meta feed (single-kit option) | `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-square-robot-master` | Not yet checked |
| `story-robot-master.html` | `meta-story` | Meta stories (single-kit option) | `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=story-robot-master` | Not yet checked |
| `feed-portrait-range.html` | `meta-portrait` | Meta feed (range option, added 2026-11-27) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-portrait-range` | Not yet checked |
| `feed-square-range.html` | `meta-square` | Meta feed (range option) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-square-range` | Not yet checked |
| `story-range.html` | `meta-story` | Meta stories (range option) | `https://www.thecreatespace.co.za/shop?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=story-range` | Not yet checked |
| `feed-portrait-engineering-play.html` | `meta-portrait` | Meta feed (engineering-play option, added 2026-11-30) | `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-portrait-engineering-play` | Not yet checked |
| `feed-square-engineering-play.html` | `meta-square` | Meta feed (engineering-play option) | `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=feed-square-engineering-play` | Not yet checked |
| `story-engineering-play.html` | `meta-story` | Meta stories (engineering-play option) | `https://www.thecreatespace.co.za/product/makerzoid-robot-master-premium?utm_source=meta&utm_medium=paid&utm_campaign=2026-12-christmas-gift-guide&utm_content=story-engineering-play` | Not yet checked |

**Single-kit option** (`feed-portrait-robot-master.html`, `feed-square-robot-master.html`, `story-robot-master.html`; styles in `single-kit.css`): the Black Friday "200+ builds" layout without the sale, because that layout performs well. Headline "200+ builds. One gift. All holiday long." Festive touches: navy "Christmas gift idea" pill with a yellow star, three small sparkles beside the headline. Fairy lights, a gift tag and a peeking robot in a Christmas hat were tried and dropped (2026-11-19). No price on the image (2026-11-19): with no discount, the full price gives people a reason to scroll past, so it stays in the primary text with the age pill on the image. Lands on the product page, not `/shop`.

**Range option** (`feed-portrait-range.html`, `feed-square-range.html`, `story-range.html`, added 2026-11-27): the Black Friday range ad (`2026-11-black-friday-sale/feed-portrait-range.html`, which performed well) without the sale. Same four top sellers (Robot Master Premium 6 to 14, VinciBot 8 to 12, NASA Lunar Telescope 8+, Makerzoid Smart Robot 6+), all in stock on 2026-11-27. Discount badges, prices and red removed; each card shows the kit and an age pill. Headline "Gifts they'll still be playing with in January." with "January" highlighted; footer "Free delivery on orders over R 1,500"; CTA "Shop STEM gifts". No CREATESPACE wordmark (Meta shows the page name above the ad). A centred navy "Christmas gift ideas" pill in capitals with light tracking and no star, and yellow, blue and orange sparkles scattered in the white space. The CTA has no arrow (dropped as templated, 2026-11-27). Square and story versions share `range.css`. Prices stay in the primary text, with full (non-sale) prices rechecked after the sale ends on 30 November.

**Engineering-play option** (`feed-portrait-engineering-play.html`, `feed-square-engineering-play.html`, `story-engineering-play.html`, added 2026-11-30; styles in `engineering-play.css`): the Christmas version of "FST26 | 16 Engineering disguised as play | Robot Master Premium", which did very well on Meta. Same kids-building photo, 47-lessons line, and three rising level blocks with a build on each. Headline "Real engineering, wrapped up as play." with "play." highlighted; the blocks became wrapped gifts (lid and white ribbon instead of brick studs); navy "Christmas gift idea" pill with a yellow star on the photo, and three sparkles beside the headline. No price on the image, orange "Shop now" CTA without an arrow. Lands on the product page. The story has its own layout: a taller photo running up into the top 270px, content down to 1650px, and the purple robot and sparkles (no text) in the bottom 270px that Instagram covers (the first version left that navy strip empty, 2026-11-30). The square uses a shorter photo strip, a slightly smaller headline and lower boxes.

The wish-list ads land on the unfiltered `/shop` because there's no gift page and the three kits span categories and ages. The on-image CTA reads "Shop STEM gifts" rather than "Shop the list" for that reason.

**Design:** a child's wish list to Father Christmas on a tilted notepad page, each wish ticked and matched to the real kit and its age, with a taped photo beside it. Shared styles in `wish-list.css`.

**Design, January calendar version:** the navy ground is a fridge door with a printed January 2027 calendar held on by a magnet, filled in by a child in marker ("built robot #37!", "burglar alarm caught my brother!", "VinciBot in Python now!"). Each kit's photo sits beside or above the calendar under a coloured magnet (orange Makerzoid, blue Snap Circuits, green VinciBot), and that kit's calendar entries are highlighted in the same colour. Same kits, ages, headline and footer as the wish list version. In the story, brand illustrations fill the top and bottom 270px that Instagram covers; no text sits there. Shared styles in `january-calendar.css`.

## Imagery

| File in `images/` | Source | Shows |
|---|---|---|
| `kids-building-makerzoid-robot.jpg` | `assets/product/makerzoid-robot-master-premium/lifestyle/kids-playing-with-pieces-with-tablet-instructions.png` (1000 x 666) | Two children building on the floor, finished robot and tablet beside them |
| `boy-building-snap-circuits.jpg` (resized to 1200 wide) | `assets/product/snap-circuits-explorer-junior/lifestyle/child-sitting-at-table-playing-with-circuits.png` (2000 x 1600) | Boy in a red jumper building a circuit at a table |
| `vincibot-on-line-track.jpg` | `assets/product/matatastudio-vincibot-coding-robot-set/lifestyle/vincibot-close-up-on-line-following-map.jpeg` (1000 x 1000) | Orange VinciBot on a line-following track, studio shot |

Each file carries its origin as an embedded comment. Girls and boys both appear.

## Ad copy (Meta)

- **Primary text:**

  > The best Christmas gifts are the ones still on the floor in January. Here are three that keep going:
  >
  > Makerzoid Robot Master Premium (ages 6-14): 600+ pieces and 200+ robots to build and code. R 2,380
  >
  > Snap Circuits Explorer Junior (ages 8-12): 101 projects, from a doorbell to a burglar alarm. R 1,350
  >
  > VinciBot (ages 8-12): a robot they code themselves, with 8 sensors and 93 challenges to work through. R 2,550
  >
  > Free delivery on orders over R 1,500.

- **Headline:** Gifts they'll still use in January
- **Description:** Free delivery over R 1,500
- **Button:** Shop now

**On-image headline:** "Unwrapped in December. Still playing in January."

Copy follows `voice-and-tone.md`: no dashes, no banned phrases, money as `R 1,500`. The humanizer rules were applied by hand, without running the skill.

### Copy options per variant

Three primary texts and three headlines for each variant; any primary text works with any headline. Description for all: "Free delivery over R 1,500". Button: Shop now. At most one emoji per primary text, none in headlines. No prices yet: recheck full (non-sale) prices on the live pages and add them before upload where the variant calls for them.

#### January calendar (`*-january.html`)

1. > What January could look like after Christmas 🗓️
   >
   > 2 Jan: built robot #37
   > 9 Jan: burglar alarm caught my brother
   > 27 Jan: VinciBot in Python now
   >
   > Makerzoid Robot Master Premium (ages 6 to 14): 200+ robots to build and code
   > Snap Circuits Explorer Junior (8 to 12): 101 projects, from a doorbell to a burglar alarm
   > MatataStudio VinciBot (8 to 12): a robot they code in blocks, then Python
   >
   > Free delivery on orders over R 1,500.
2. > Unwrapped in December. Still playing in January 🎁
   >
   > Each of these kits has plenty to work through: 200+ robots to build, 101 circuit projects and a robot that moves from block coding to Python.
   >
   > Makerzoid Robot Master Premium (6 to 14), Snap Circuits Explorer Junior (8 to 12) and MatataStudio VinciBot (8 to 12).
   >
   > Free delivery on orders over R 1,500.
3. > Three Christmas gifts with enough in the box to last the holidays 🤖
   >
   > Robots to build, circuits to snap together and a robot to code. Ages 6 to 14.
   >
   > Free delivery on orders over R 1,500.

**Headlines:** Gifts they'll still use in January / Unwrapped in December, still playing / Three STEM gifts that keep going

The calendar is an imagined child's January, so option 1 says "could look like" rather than presenting it as a real customer's diary.

#### Single kit (`*-robot-master.html`)

1. > 🎁 One gift, 200+ robots.
   >
   > The Makerzoid Robot Master Premium has 600+ pieces. Your child builds a robot, codes it to move in the app, then takes it apart and builds another.
   >
   > The 47 lessons start simple and get harder as they go.
   >
   > Ages 6 to 14. Free delivery on orders over R 1,500.
2. > The school holidays are long. This kit helps 🤖
   >
   > The Makerzoid Robot Master Premium has 600+ pieces and instructions for 200+ robots. They build one, program it with drag-and-drop blocks in the app, then start on the next.
   >
   > Ages 6 to 14. Free delivery on orders over R 1,500.
3. > Build a robot. Code it. Take it apart. Build another 🔁
   >
   > 600+ pieces and 200+ robots in one box, for ages 6 to 14.
   >
   > Makerzoid Robot Master Premium. Free delivery on orders over R 1,500.

**Headlines:** 200+ robots in one Christmas gift / Something to build all holiday / A robot kit for ages 6 to 14

#### Range (`*-range.html`)

1. > Four gifts that keep going after Christmas morning 🎄
   >
   > Makerzoid Robot Master Premium (ages 6 to 14): 200+ robots to build and code
   > MatataStudio VinciBot (8 to 12): a robot they code in blocks, then Python
   > NASA Lunar Telescope (8+): craters on the Moon, up close at 90x
   > Makerzoid Smart Robot (6+): 72+ robots that move on their own, no app or coding
   >
   > Free delivery on orders over R 1,500.
2. > Christmas is one day. The school holidays last for weeks 🗓️
   >
   > Each of these kits has enough in the box to keep going: 200+ robots to build, coding that moves up to Python, a telescope for clear nights, and 72 robots that need no screen.
   >
   > Ages 6 to 14. Free delivery on orders over R 1,500.
3. > Four STEM gifts for ages 6 to 14 🎁
   >
   > Robots to build, robots to code, and a telescope for the Moon.
   >
   > Free delivery on orders over R 1,500.
4. > Some gifts get finished on Boxing Day. These ones grow with them 🤖
   >
   > Makerzoid Robot Master Premium (ages 6 to 14): 200+ robots, from simple builds to ones they code in the app
   > MatataStudio VinciBot (8 to 12): starts with block coding and moves on to Python
   > NASA Lunar Telescope (8+): a new view of the Moon every clear night
   > Makerzoid Smart Robot (6+): 72+ robots to build, each one different from the last
   >
   > Free delivery on orders over R 1,500.
5. > The best part of a building kit is the next build 🎁
   >
   > Our four picks have hundreds of robots between them, coding that gets harder as they get better, and a telescope that's ready whenever the Moon is out.
   >
   > Ages 6 to 14. Free delivery on orders over R 1,500.
6. > Looking for a gift that's still on the table in March? 🎄
   >
   > Three of these kits come apart and build into something new, so there's always another robot to make or another line of code to try.
   >
   > Four STEM gifts for ages 6 to 14. Free delivery on orders over R 1,500.

**Headlines:** Gifts they'll still use in January / STEM gifts for ages 6 to 14 / Robots, coding and the Moon

Option 2 makes the long-lasting point through the school holidays instead of claiming most toys are forgotten (see "Not claiming"). Option 6 says "three of these kits" because the telescope doesn't come apart.

#### Engineering-play (`*-engineering-play.html`)

1. > A Christmas gift with three levels to work through 🎁
   >
   > Level 1: building structures that stand up and balance
   > Level 2: adding gears and motors so the robots move
   > Level 3: coding them in Scratch and using sensors
   >
   > The Makerzoid Robot Master Premium has 47 video lessons that take your child through all three, with 600+ pieces and 200+ robots to build along the way.
   >
   > Ages 6 to 14. Free delivery on orders over R 1,500.
2. > They'll think they're playing with robots. They're also learning how gears, motors and code work 🤖
   >
   > The Makerzoid Robot Master Premium starts with simple builds and works up to programming robots with sensors, across 47 video lessons.
   >
   > Ages 6 to 14. Free delivery on orders over R 1,500.
3. > Simple enough for a 6-year-old. Still a challenge at 14 ⚙️
   >
   > The Makerzoid Robot Master Premium has three levels of lessons, from building frames to coding robots that react with sensors.
   >
   > Free delivery on orders over R 1,500.

**Headlines:** Real engineering, wrapped up as play / A robot kit that grows with them / From first build to coding robots

Level facts (structures, gears and motion, Scratch and sensors; 47 video lessons) come from `assets/product/makerzoid-robot-master-premium/content.md`.

## Constraints

- Christmas styling stays on brand: navy and white with accent colours, Outfit, with Caveat only for the child's handwriting. The festive touch is "Dear Father Christmas" and one doodled star, not snow or red-and-green.
- Keep partner logos off navy (`marketing/PRODUCT.md`). The kits are named without logos.
- Prices stay in the primary text only and must be rechecked on the live pages just before upload on 1 December.

## Open questions

1. **Last order date for Christmas delivery.** Do we want to tell people "order by [date]" for delivery before 25 December? It needs a date confirmed with The Courier Guy. Until then the ad makes no delivery-by-Christmas promise.
2. **Carousel version.** The square format could also run as a three-card carousel with each card going to its product page. Worth adding?
