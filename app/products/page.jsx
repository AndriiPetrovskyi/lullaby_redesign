// All candles: /products. A photo across the screen, the title, then tiles
// (photo, name, top notes, price): three in a row, two on a phone.
import Link from "next/link";
import GaPageView from "../../src/components/GaPageView.jsx";
import ImageFrame from "../../src/components/ImageFrame.jsx";
import LoadingImage from "../../src/components/LoadingImage.jsx";
import { absoluteUrl } from "../../src/config/seo.js";
import { pageMetadata } from "../../src/lib/metadata.js";
import { fetchProductsOrNull } from "../../src/lib/serverApi.js";
import { buildItemListJsonLd } from "../../src/utils/seo.js";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  path: "/products",
  title: "All Scents",
  description:
    "Browse every Lullaby scent — hand-poured candles in handmade gypsum vessels, each with a handwritten message in a vial tucked inside.",
});
const TITLE = metadata.title;

// Candles come from the backend; refreshed within five minutes.
export const revalidate = 300;

// The first line of the top notes, or of the scent description.
function scentTeaser(candle) {
  if (candle.fragranceNotes?.top) return candle.fragranceNotes.top;
  return candle.scent?.split(/\r?\n/)[0]?.trim() || null;
}

export default async function ProductsPage() {
  const candles = await fetchProductsOrNull();
  // On the live site a backend that doesn't answer leaves the last good page
  // up: an error during a refresh keeps the cached one. A build with the
  // backend down, and a local run without it, get the message below.
  if (
    candles === null &&
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PHASE !== "phase-production-build"
  ) {
    throw new Error("The backend didn't return the candles");
  }

  return (
    <main className={`container ${styles.page}`}>
      <GaPageView title={TITLE} />
      {candles?.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildItemListJsonLd(candles, absoluteUrl)) }}
        />
      )}

      <div className={styles.banner}>
        <ImageFrame
          src="/images/hero-candles.jpg"
          alt="Colourful Lullaby gypsum vessels in a row on an old wooden table"
          height="350px"
          mobileHeight="180px"
          // On a narrow phone screen the vessels stay in the frame, not the empty table.
          x={75}
          y={30}
          priority
        />
      </div>

      <div className={styles.content}>
        <h1>All Scents</h1>

        {!candles ? (
          <p className={styles.message}>We couldn't load the candles. Please try again shortly.</p>
        ) : candles.length === 0 ? (
          <p className={styles.message}>No candles here yet — check back soon.</p>
        ) : (
          <div className={styles.grid}>
            {candles.map((candle) => (
              <Link key={candle.slug} href={`/products/${candle.slug}`} className={styles.card}>
                <LoadingImage
                  src={candle.tileImage ?? candle.image}
                  alt={`${candle.name} in a Lullaby gypsum vessel`}
                  width={800}
                  height={800}
                  sizes="(max-width: 767px) 50vw, 400px"
                  className={styles.photo}
                />
                <h3 className={styles.name}>{candle.name}</h3>
                {scentTeaser(candle) && <p className={styles.scent}>{scentTeaser(candle)}</p>}
                <p className={styles.price}>${candle.price}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
