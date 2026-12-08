import { Button, Column, Heading, Img, Link, Row, Section, Text } from "@react-email/components";
import { formatPrice, getProductByHandle, type ProductDetail } from "../src/lib/shopify";
import { EmailLayout } from "./components/EmailLayout";

const NEZHA_HANDLE = "elecfreaks-nezha-48-in-1-inventors-kit";
const TPBOT_HANDLE = "elecfreaks-tpbot-car-kit";
const RING_BIT_HANDLE = "elecfreaks-micro-bit-6-in-1-ring-bit-kit";
const CUTEBOT_PRO_HANDLE = "elecfreaks-micro-bit-smart-cutebot-pro";
const MICROBIT_GO_HANDLE = "bbc-micro-bit-go";
const DEFAULT_BASE_URL = "https://www.thecreatespace.co.za";

export const metadata = {
  name: "ELECFREAKS new and back in stock (December 2026)",
  subject: "Two new micro:bit kits, and two favourites are back",
  previewText:
    "Meet the Nezha Inventor's Kit and the TPBot car. The Ring:bit Bricks Pack and Cutebot Pro are back in stock too.",
};

type Props = {
  baseUrl: string;
  nezha: ProductDetail;
  tpbot: ProductDetail;
  ringBit: ProductDetail;
  cutebotPro: ProductDetail;
  microbitGo: ProductDetail;
};

export async function loadProps(): Promise<Props> {
  const baseUrl = process.env.EMAIL_ASSET_BASE_URL ?? DEFAULT_BASE_URL;
  const handles = [NEZHA_HANDLE, TPBOT_HANDLE, RING_BIT_HANDLE, CUTEBOT_PRO_HANDLE, MICROBIT_GO_HANDLE];
  const products = await Promise.all(handles.map((handle) => getProductByHandle(handle)));
  products.forEach((product, i) => {
    if (!product) {
      throw new Error(
        `Product "${handles[i]}" not found in Shopify. Update the handle in elecfreaks-new-and-restocked-dec-2026.tsx.`,
      );
    }
  });
  const [nezha, tpbot, ringBit, cutebotPro, microbitGo] = products as ProductDetail[];
  return { baseUrl, nezha, tpbot, ringBit, cutebotPro, microbitGo };
}

function priceOf(product: ProductDetail) {
  return formatPrice(
    product.priceRange.minVariantPrice.amount,
    product.priceRange.minVariantPrice.currencyCode,
  );
}

/** Shopify CDN can resize and re-encode, so WebP originals still reach Outlook as JPEG. */
function thumbnailUrl(url: string, width: number) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}width=${width}&format=jpg`;
}

type AccentTone = "blue" | "orange" | "green" | "purple";

const ACCENT_BAR: Record<AccentTone, string> = {
  blue: "bg-brand-blue",
  orange: "bg-orange",
  green: "bg-brand-green",
  purple: "bg-[#AC4DFF]",
};

const ACCENT_BORDER: Record<AccentTone, string> = {
  blue: "border-l-brand-blue",
  orange: "border-l-orange",
  green: "border-l-brand-green",
  purple: "border-l-[#AC4DFF]",
};

type NewKitCardProps = {
  product: ProductDetail;
  baseUrl: string;
  image: { src: string; alt: string; width: number; height: number };
  ageBadge: string;
  heading: string;
  body: string;
  ctaLabel: string;
  tone: AccentTone;
};

function NewKitCard({
  product,
  baseUrl,
  image,
  ageBadge,
  heading,
  body,
  ctaLabel,
  tone,
}: NewKitCardProps) {
  const productUrl = `${baseUrl}/product/${product.handle}`;
  const displayHeight = Math.round((536 * image.height) / image.width);

  return (
    <Section className="mt-6 overflow-hidden rounded-xl border border-solid border-gray-200">
      <Section className={`${ACCENT_BAR[tone]} h-2 leading-none`}>&nbsp;</Section>
      <Link href={productUrl}>
        <Img
          src={`${baseUrl}${image.src}`}
          alt={image.alt}
          width="536"
          height={String(displayHeight)}
          className="block h-auto w-full"
        />
      </Link>
      <Section className="px-6 py-6">
        <Text className="m-0 inline-block rounded-full bg-navy px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          New
        </Text>
        <Text className="m-0 ml-2 inline-block rounded-full bg-[#f5f6fb] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
          {ageBadge}
        </Text>
        <Heading as="h3" className="mb-0 mt-3 text-xl font-semibold leading-snug text-navy">
          {heading}
        </Heading>
        <Text className="m-0 mt-1 text-sm font-semibold text-gray-500">{product.title}</Text>
        <Text className="mt-3 text-base leading-relaxed text-gray-700">{body}</Text>
        <Text className="m-0 text-xl font-semibold text-navy">{priceOf(product)}</Text>
        <Section className="mt-4">
          <Button
            href={productUrl}
            className="rounded-md bg-navy px-6 py-3 text-base font-semibold text-white"
          >
            {ctaLabel}
          </Button>
        </Section>
      </Section>
    </Section>
  );
}

type RestockRowProps = {
  product: ProductDetail;
  baseUrl: string;
  ageBadge: string;
  tagline: string;
  tone: AccentTone;
};

function RestockRow({ product, baseUrl, ageBadge, tagline, tone }: RestockRowProps) {
  const productImage = product.images.edges[0]?.node;
  const productUrl = `${baseUrl}/product/${product.handle}`;

  return (
    <Section
      className={`mt-4 rounded-xl border-0 border-l-[6px] border-solid bg-[#f5f6fb] ${ACCENT_BORDER[tone]}`}
    >
      <Row>
        <Column className="w-[132px] py-4 pl-4 align-top">
          {productImage ? (
            <Link href={productUrl}>
              <Img
                src={thumbnailUrl(productImage.url, 232)}
                alt={productImage.altText ?? product.title}
                width="116"
                height="116"
                className="block rounded-lg bg-white object-contain"
              />
            </Link>
          ) : null}
        </Column>
        <Column className="py-4 pl-4 pr-5 align-top">
          <Text className="m-0 text-xs font-semibold uppercase tracking-wide text-gray-500">
            {ageBadge}
          </Text>
          <Heading as="h3" className="m-0 mt-1 text-lg font-semibold leading-snug text-navy">
            <Link href={productUrl} className="text-navy no-underline">
              {product.title}
            </Link>
          </Heading>
          <Text className="m-0 mt-1 text-sm leading-relaxed text-gray-700">{tagline}</Text>
          <Text className="m-0 mt-2 text-base font-semibold text-navy">
            {priceOf(product)}
            <Link href={productUrl} className="ml-3 text-sm font-semibold text-orange underline">
              View kit
            </Link>
          </Text>
        </Column>
      </Row>
    </Section>
  );
}

export default function ElecfreaksNewAndRestockedDec2026({
  baseUrl,
  nezha,
  tpbot,
  ringBit,
  cutebotPro,
  microbitGo,
}: Props) {
  const shopUrl = `${baseUrl}/shop?brand=elecfreaks`;
  const microbitGoUrl = `${baseUrl}/product/${microbitGo.handle}`;

  return (
    <EmailLayout previewText={metadata.previewText} baseUrl={baseUrl} headerVariant="white">
      {/* Navy hero band */}
      <Section className="overflow-hidden rounded-2xl bg-navy px-6 py-8 text-center">
        <Text className="m-0 text-xs font-semibold uppercase tracking-widest text-brand-yellow">
          New in · Back in stock
        </Text>
        <Heading className="mb-3 mt-3 text-4xl font-semibold leading-tight text-white">
          Two new kits.<br />Two favourites back.
        </Heading>
        <Text className="m-0 text-base leading-relaxed text-gray-300">
          Our ELECFREAKS shelf just got bigger. Meet the Nezha Inventor&apos;s Kit and the TPBot
          car, plus the Ring:bit Bricks Pack and Cutebot Pro have landed again.
        </Text>
        <Section className="mt-6">
          <Button
            href={shopUrl}
            className="rounded-full bg-orange px-7 py-3 text-base font-semibold text-white"
          >
            Shop ELECFREAKS
          </Button>
        </Section>
      </Section>

      {/* Lifestyle photo */}
      <Section className="mt-6 overflow-hidden rounded-2xl">
        <Img
          src={`${baseUrl}/images/products/elecfreaks-nezha-48-in-1-inventors-kit/kids-classroom-nezha-builds-smart-city-mat.jpg`}
          alt="Children gathered around a city map mat, testing the cars and gadgets they built with the Nezha kit"
          width="536"
          height="402"
          className="block h-auto w-full"
        />
      </Section>

      {/* New products */}
      <Section className="mt-8">
        <Text className="m-0 text-xs font-semibold uppercase tracking-widest text-orange">
          Just arrived
        </Text>
        <Heading as="h2" className="m-0 mt-1 text-2xl font-semibold text-navy">
          New on our shelves
        </Heading>
        <Text className="mt-2 text-base leading-relaxed text-gray-700">
          Two new ways to get kids building and coding with the BBC micro:bit. One is a big box of
          bricks, motors and sensors. The other is a robot car that drives itself the day it
          arrives.
        </Text>
      </Section>

      <NewKitCard
        product={nezha}
        baseUrl={baseUrl}
        image={{
          src: "/images/products/elecfreaks-nezha-48-in-1-inventors-kit/nezha-kit-sensors-motors-and-bricks.jpg",
          alt: "Nezha Inventor's Kit sensors, motors, servo, controller board and bags of building bricks laid out on a table",
          width: 900,
          height: 599,
        }}
        ageBadge="Ages 8 to 16 · 48 projects"
        heading="Nezha Inventor's Kit"
        body="Over 400 bricks, 8 sensors and lights, 2 motors and a servo, all in one box. Kids build cars, fans and walking robots, then code them to move and react. Everything plugs straight into one controller, so there's no soldering, and it recharges by USB."
        ctaLabel="Meet the Nezha kit"
        tone="orange"
      />
      <NewKitCard
        product={tpbot}
        baseUrl={baseUrl}
        image={{
          src: "/images/products/elecfreaks-tpbot-car-kit/child-inserting-microbit-into-tpbot.jpg",
          alt: "Child slotting a BBC micro:bit into the top of a blue TPBot robot car",
          width: 774,
          height: 642,
        }}
        ageBadge="Ages 8 to 14 · 23 projects"
        heading="TPBot robot car"
        body="TPBot arrives fully built. Add batteries, press the button, and it follows the track on the included map by itself. When your child is ready to take the wheel, they slot in a micro:bit and code it with drag-and-drop blocks, then move up to Python."
        ctaLabel="Meet TPBot"
        tone="blue"
      />

      {/* Back in stock */}
      <Section className="mt-10 rounded-2xl bg-brand-yellow px-6 py-6 text-center">
        <Heading as="h2" className="m-0 text-2xl font-semibold text-navy">
          Back in stock
        </Heading>
        <Text className="m-0 mt-2 text-base leading-relaxed text-navy">
          Two micro:bit favourites are on our shelves again, ready to build, code and drive.
        </Text>
      </Section>

      <RestockRow
        product={ringBit}
        baseUrl={baseUrl}
        ageBadge="Ages 7 to 12 · 6 projects + a bonus"
        tagline="200+ LEGO-compatible bricks, two servos and a rainbow LED strip. Build a car or a desk lamp, then code it to move."
        tone="green"
      />
      <RestockRow
        product={cutebotPro}
        baseUrl={baseUrl}
        ageBadge="Ages 8 to 14 · 19 projects"
        tagline="A ready-built robot car with precision motors. Code it to follow lines, dodge obstacles and drive an exact distance."
        tone="purple"
      />

      {/* micro:bit note */}
      <Section className="mt-8 rounded-2xl bg-navy px-6 py-6">
        <Row>
          <Column className="w-[72px] align-top">
            <Img
              src={thumbnailUrl(microbitGo.images.edges[0]?.node.url ?? "", 120)}
              alt="BBC micro:bit Go"
              width="60"
              height="60"
              className="block rounded-lg bg-white object-contain"
            />
          </Column>
          <Column className="pl-4 align-top">
            <Heading as="h3" className="m-0 text-lg font-semibold text-white">
              Every kit here runs on a BBC micro:bit
            </Heading>
            <Text className="m-0 mt-1 text-sm leading-relaxed text-gray-300">
              The micro:bit isn&apos;t in the box, so it&apos;s the brain your child moves from
              kit to kit. Already have one? You&apos;re set. If not, add a BBC micro:bit Go on
              any kit&apos;s page, or{" "}
              <Link href={microbitGoUrl} className="font-semibold text-brand-yellow underline">
                get one on its own for {priceOf(microbitGo)}
              </Link>
              .
            </Text>
          </Column>
        </Row>
      </Section>

      <Section className="mt-8 text-center">
        <Button
          href={shopUrl}
          className="rounded-md bg-navy px-6 py-3 text-base font-semibold text-white"
        >
          See all ELECFREAKS kits
        </Button>
      </Section>

      {/* Closing */}
      <Section className="mb-2 mt-6 text-center">
        <Text className="m-0 text-xs text-gray-500">
          Batteries are not included with TPBot, the Ring:bit Bricks Pack or the Cutebot Pro. You
          can add the right ones on each product page before checkout.
        </Text>
      </Section>
    </EmailLayout>
  );
}

function previewProduct(handle: string, title: string, amount: string): ProductDetail {
  return {
    id: `preview-${handle}`,
    title,
    handle,
    description: "",
    descriptionHtml: "",
    vendor: "",
    productType: "",
    tags: [],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount, currencyCode: "ZAR" },
      maxVariantPrice: { amount, currencyCode: "ZAR" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: "0.00", currencyCode: "ZAR" },
    },
    images: {
      edges: [
        {
          node: {
            url: `https://placehold.co/232x232/0C1446/FFFFFF/png?text=${encodeURIComponent(title)}`,
            altText: title,
          },
        },
      ],
    },
    media: { edges: [] },
    variants: { edges: [] },
    minAge: null,
    maxAge: null,
    batteriesRequired: null,
    batteriesIncluded: null,
    batteriesList: null,
    projects: null,
    guide: null,
    soldering: null,
    codingPlatform: null,
    rating: null,
    ratingCount: null,
  };
}

ElecfreaksNewAndRestockedDec2026.PreviewProps = {
  baseUrl: DEFAULT_BASE_URL,
  nezha: previewProduct(NEZHA_HANDLE, "ELECFREAKS Nezha 48-in-1 Inventor's Kit for micro:bit", "2480.00"),
  tpbot: previewProduct(TPBOT_HANDLE, "ELECFREAKS TPBot Car Kit for micro:bit", "980.00"),
  ringBit: previewProduct(RING_BIT_HANDLE, "ELECFREAKS micro:bit 6-in-1 Ring:bit Bricks Pack", "1100.00"),
  cutebotPro: previewProduct(CUTEBOT_PRO_HANDLE, "ELECFREAKS micro:bit Smart Cutebot Pro", "1200.00"),
  microbitGo: previewProduct(MICROBIT_GO_HANDLE, "BBC micro:bit Go", "450.00"),
} satisfies Props;
