// About, section 1: why we do this. Text in the centre, under it a collage
// of the gift box photos (as the home page's Stages). On a phone the photos
// scroll sideways.
import ImageFrame from "../ImageFrame.jsx";
import styles from "./IntroSection.module.css";

// width, height: the frame; offset: moves it down, so the photos stand at
// different heights; x, y, scale: the part of the photo shown (ImageFrame).
// The story: empty box, insert, box with the candle, closed and ready to give.
const photos = [
  { src: "/images/box-open-empty.jpg", alt: "An open, empty black gift box", width: 148, height: 302, offset: 0, x: 50, y: 50, scale: 1 },
  { src: "/images/box-insert.jpg", alt: "The black insert with places for the candle and the vial", width: 126, height: 128, offset: 100, x: 48, y: 50, scale: 1.3 },
  { src: "/images/box-with-candle.jpg", alt: "An open box: a yellow Lullaby candle in its insert and the vial with a note", width: 212, height: 260, offset: 28, x: 55, y: 55, scale: 1 },
  { src: "/images/box-closed.jpg", alt: "The closed black Lullaby gift box", width: 166, height: 240, offset: 48, x: 50, y: 50, scale: 1 },
];

export default function IntroSection() {
  return (
    <section className={styles.section}>
      <div className={styles.text}>
        <h1 className={styles.title}>
          A gift you <span className={styles.accent}>want</span> to give
        </h1>
        <p className={styles.subtitle}>
          One that doesn&apos;t just look beautiful, but means something to the
          person it&apos;s for. That&apos;s why we made a gift out of what we love
          ourselves: handmade candles, beautiful packaging and a chance to add
          a few personal words.
        </p>
      </div>

      <div className={styles.gallery}>
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            className={styles.photo}
            style={{ marginTop: `calc(${photo.offset}px * var(--photo-scale))` }}
          >
            <ImageFrame
              src={photo.src}
              alt={photo.alt}
              width={`calc(${photo.width}px * var(--photo-scale))`}
              height={`calc(${photo.height}px * var(--photo-scale))`}
              x={photo.x}
              y={photo.y}
              scale={photo.scale}
              sizes="250px"
              priority={index < 2}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
