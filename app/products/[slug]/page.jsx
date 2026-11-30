import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "../../../src/lib/metadata.js";
import { fetchProduct } from "../../../src/lib/serverApi.js";
import GaPageView from "../../../src/components/GaPageView.jsx";
import { BuyProvider } from "../../../src/components/product/BuyContext.jsx";
import CraftSection from "../../../src/components/product/CraftSection.jsx";
import GiftSection from "../../../src/components/product/GiftSection.jsx";
import MessageSection from "../../../src/components/product/MessageSection.jsx";
import NoteForm from "../../../src/components/product/NoteForm.jsx";
import NotesSection from "../../../src/components/product/NotesSection.jsx";
import ProductInfo from "../../../src/components/product/ProductInfo.jsx";
import ProductMedia from "../../../src/components/product/ProductMedia.jsx";
import ReadyGiftSection from "../../../src/components/product/ReadyGiftSection.jsx";
import Reviews, { ReviewsSummary } from "../../../src/components/product/Reviews.jsx";
import SecondLifeSection from "../../../src/components/product/SecondLifeSection.jsx";
import StickyBuyBar from "../../../src/components/product/StickyBuyBar.jsx";
import styles from "../../../src/components/product/ProductPage.module.css";
import { DELIVERY_TIME, DISPATCH_TIME } from "../../../src/config/contact.js";
import { absoluteUrl } from "../../../src/config/seo.js";
import { buildProductJsonLd, toMetaDescription } from "../../../src/utils/seo.js";

// Next needs a literal here; the same 5 minutes as REVALIDATE_SECONDS.
export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = `/products/${slug}`;
  const product = await fetchProduct(slug);
  if (product === null) return pageMetadata({ path, title: "Product Not Found", noindex: true });
  if (!product) return pageMetadata({ path });
  return pageMetadata({
    path,
    title: product.name,
    description: toMetaDescription(product.description),
    // Resized by the backend; full-size originals can exceed Facebook's 8 MB limit.
    image: product.image ? `${product.image}?w=1200` : undefined,
    type: "product",
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  // The same request as in generateMetadata; Next fetches it once.
  const product = await fetchProduct(slug);
  if (product === null) notFound();
  // The backend didn't answer: on the live site an error during a refresh
  // keeps the last good page up; a local run without it gets a message.
  if (!product) {
    if (process.env.NODE_ENV === "production") throw new Error("The backend didn't return the candle");
    return (
      <main className={`container ${styles.page}`}>
        <h1 className={styles.title}>We couldn&apos;t load this candle</h1>
        <p className={styles.scent}>The backend isn&apos;t answering. Please try again shortly.</p>
      </main>
    );
  }

  const jsonLd = buildProductJsonLd(product, absoluteUrl(`/products/${product.slug}`));

  return (
    <main className={`container ${styles.page}`}>
      {/* React moves this into <head>. */}
      <meta property="og:type" content="product" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GaPageView title={`${product.name} | Lullaby`} />

      <BuyProvider product={product}>
        <Link href="/products" className={styles.back}>
          ← All scents
        </Link>

        {/* The sticky bar shows once this has scrolled away. */}
        <div id="buy-box" className={styles.layout}>
          <div className={styles.photoBox}>
            <ProductMedia product={product} />
          </div>

          <div className={styles.info}>
            <div className={styles.titleBox}>
              <div className={styles.reviews}>
                <ReviewsSummary />
              </div>
              <h1 className={styles.title}>{product.name}</h1>
              {product.fragranceNotes?.top && <p className={styles.scent}>{product.fragranceNotes.top}</p>}
            </div>
            <p className={styles.price}>${product.price}</p>

            <h2 className={styles.subheading}>In the box</h2>
            <ul className={styles.contents}>
              <li>A soy wax candle in a handmade gypsum vessel, about 40 hours of burning</li>
              <li>Your note, handwritten, in a glass vial</li>
              <li>A black gift box</li>
            </ul>

            <NoteForm />

            <p className={styles.delivery}>
              Free shipping · ships in {DISPATCH_TIME} · arrives in {DELIVERY_TIME}
            </p>

            <ProductInfo />
          </div>
        </div>

        <NotesSection product={product} />
        <CraftSection />
        <MessageSection />
        <GiftSection />
        <SecondLifeSection />
        <ReadyGiftSection />
        <Reviews />
        <StickyBuyBar />
      </BuyProvider>
    </main>
  );
}
