// About, section 4 (last): who is behind the gifts. Title, wide photo of
// us in the workshop, text, and a link on to the candles.
import ImageFrame from "../ImageFrame.jsx";
import MoreLink from "../MoreLink.jsx";
import styles from "./TeamSection.module.css";

export default function TeamSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Behind every gift is <span className={styles.accent}>us</span>
      </h2>

      <ImageFrame
        src="/images/team-workshop.jpg"
        alt="Us in our workshop: at a table with vessels, a vial and notes, coloured Lullaby vessels on the shelves"
        width="650px"
        // 4/3 rather than 16/9: the faces and the vial with notes both fit.
        ratio="4/3"
        mobileWidth="100%"
        mobileRatio="1/1"
        sizes="(max-width: 767px) 100vw, 650px"
      />

      <p className={styles.text}>
        Lullaby Rituals is our shared work, one we put a lot of time, care and
        love into.
        <br />
        We make every candle ourselves, think through the details and prepare
        every gift for shipping. It matters to us that each box reaches you
        exactly as we imagined it.
        <br />
        We believe the nicest gifts come from a simple wish: to give someone a
        little joy. That&apos;s what inspires everything we do.
      </p>

      {/* The end of the page leads on to the candles, not into the footer. */}
      <MoreLink href="/products" className={styles.more}>
        Choose a candle
      </MoreLink>
    </section>
  );
}
