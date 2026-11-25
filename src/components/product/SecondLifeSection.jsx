// The vessel's second life: a video of planting seeds in it.
import SoundVideo from "./SoundVideo.jsx";
import styles from "./SecondLifeSection.module.css";

export default function SecondLifeSection() {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <div className={styles.text}>
          <h2 className={styles.title}>
            Don&apos;t throw the vessel away: <span className={styles.accent}>plant</span>{" "}
            a flower in it
          </h2>
          <p className={styles.subtitle}>
            When the candle has burned down, the vessel is easy to clean of the
            last wax. Then it becomes a pot for a plant, a holder for brushes
            or a little box for small things.
          </p>
        </div>
        <SoundVideo
          src="/videos/seeds-planting.mp4"
          poster="/videos/seeds-planting-poster.jpg"
          label="Planting seeds in a Lullaby vessel: adding soil, sowing, watering"
          styles={styles}
        />
      </div>
    </section>
  );
}
