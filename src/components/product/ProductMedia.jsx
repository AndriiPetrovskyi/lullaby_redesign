"use client";

// The product's photos (and video): one large, with a counter, lines and
// arrows under it; swipe on a phone. First the candle without background
// (or its main photo), then its gallery. An ad's `?photo=<file name>` opens
// on the photo the ad showed.
import { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import LoadingCover from "../LoadingCover.jsx";
import { photoKey, uniquePhotos, withPhotoFirst } from "../../utils/images.js";
import styles from "./ProductMedia.module.css";

const twoDigits = (number) => String(number).padStart(2, "0");

function Gallery({ product, adPhoto }) {
  const photos = withPhotoFirst(
    uniquePhotos([product.cutout ?? product.image, product.image, ...(product.gallery ?? [])]),
    adPhoto,
  );
  const items = photos.map((src, index) => ({
    type: src === product.cutout ? "cutout" : "photo",
    src,
    alt: index === 0 ? `${product.name} in a Lullaby gypsum vessel` : `${product.name}, photo ${index + 1}`,
  }));
  if (product.video) {
    items.push({ type: "video", src: product.video, alt: `${product.name}: video of the candle` });
  }

  const [active, setActive] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const current = items[active] ?? items[0];

  const show = (index) => setActive((index + items.length) % items.length);

  function handleTouchEnd(event) {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (distance < -50) show(active + 1);
    if (distance > 50) show(active - 1);
    setTouchStartX(null);
  }

  return (
    <div className={styles.gallery}>
      <div
        className={styles.stage}
        onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
        onTouchEnd={handleTouchEnd}
      >
        {/* key: a new element each time, so the fade-in runs again */}
        <div key={current.src} className={styles.slide}>
          {current.type === "video" ? (
            <>
              <video
                className={styles.photo}
                src={current.src}
                autoPlay
                muted
                loop
                playsInline
                onLoadedData={() => setVideoReady(true)}
                aria-label={current.alt}
              />
              {!videoReady && <LoadingCover />}
            </>
          ) : (
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className={current.type === "cutout" ? styles.cutout : styles.photo}
              priority={active === 0}
            />
          )}
        </div>
      </div>

      {items.length > 1 && (
        <div className={styles.controls}>
          <span className={styles.counter}>
            {twoDigits(active + 1)} / {twoDigits(items.length)}
          </span>
          <div className={styles.lines}>
            {items.map((item, index) => (
              <button
                key={photoKey(item.src) + index}
                type="button"
                className={index === active ? `${styles.line} ${styles.lineActive}` : styles.line}
                onClick={() => show(index)}
                aria-label={item.type === "video" ? "Show the video" : `Show photo ${index + 1}`}
                aria-pressed={index === active}
              />
            ))}
          </div>
          <div className={styles.arrows}>
            <button type="button" className={styles.arrow} onClick={() => show(active - 1)} aria-label="Previous photo">
              ←
            </button>
            <button type="button" className={styles.arrow} onClick={() => show(active + 1)} aria-label="Next photo">
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GalleryFromUrl({ product }) {
  const adPhoto = useSearchParams().get("photo");
  return <Gallery key={adPhoto ?? ""} product={product} adPhoto={adPhoto} />;
}

// The page is built ahead of time, so `?photo=` is only known in the
// browser: until then the gallery opens on the first photo.
export default function ProductMedia({ product }) {
  return (
    <Suspense fallback={<Gallery product={product} adPhoto={null} />}>
      <GalleryFromUrl product={product} />
    </Suspense>
  );
}
