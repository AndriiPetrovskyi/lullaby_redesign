// Handmade: the video of making a vessel, then a few words about it.
import SoundVideo from "./SoundVideo.jsx";
import styles from "./CraftSection.module.css";

export default function CraftSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Each one passes through our <span className={styles.accent}>hands</span>
      </h2>
      <SoundVideo
        src="/videos/craft-process.mp4"
        poster="/videos/craft-process-poster.jpg"
        label="How we make a vessel: mixing the gypsum, pouring it into the mould, taking it out and sanding it"
        styles={styles}
      />
      <p className={styles.subtitle}>
        We make every candle by hand, from pouring the gypsum to the last
        touches. We take care over every detail, so you may notice tiny
        differences between them: that&apos;s what makes handmade special.
      </p>
    </section>
  );
}
