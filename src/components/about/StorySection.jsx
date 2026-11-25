// About, section 2: how Lullaby began. Title, photo of the moulds, text.
import ImageFrame from "../ImageFrame.jsx";
import styles from "./StorySection.module.css";

export default function StorySection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        From a small <span className={styles.accent}>workshop</span> to a big idea
      </h2>

      <ImageFrame
        src="/images/story-molds.jpg"
        alt="Moulds filled with gypsum on the workbench"
        width="520px"
        ratio="4/3"
        mobileWidth="100%"
        mobileRatio="4/5"
        // A portrait photo: keep the mould in front in the frame.
        x={60}
        y={60}
        sizes="(max-width: 767px) 100vw, 520px"
      />

      <p className={styles.text}>
        We&apos;ve worked with gypsum for a long time and started out making
        vessels for candles. We gave them to friends and family, until one day
        we decided to go further and turn them into a complete gift. That&apos;s
        how the idea came about: a handmade candle, beautiful packaging and a
        personal message, all in one box.
      </p>
    </section>
  );
}
