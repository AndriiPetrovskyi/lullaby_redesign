// The last section: the gift as it looks in someone's hands.
import ImageFrame from "../ImageFrame.jsx";
import BuyButton from "./BuyButton.jsx";
import styles from "./ReadyGiftSection.module.css";

export default function ReadyGiftSection() {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <ImageFrame
          src="/images/gift-box-hands.jpg"
          alt="Hands in black gloves holding a closed black Lullaby box"
          width="560px"
          height="480px"
          mobileWidth="100%"
          mobileRatio="4/5"
          x={50}
          y={60}
          sizes="(max-width: 767px) 100vw, 560px"
        />
        <div className={styles.text}>
          <h2 className={styles.title}>
            A gift that already has <span className={styles.accent}>everything</span>
          </h2>
          <p className={styles.subtitle}>
            You&apos;re not ordering just a candle, but a gift thought through
            to the last detail, from the beautiful packaging to your personal
            message. We take care of the packing and the shipping.
          </p>
          <p className={styles.facts}>candle + note + box, in one order</p>
          <BuyButton>Order the gift</BuyButton>
        </div>
      </div>
    </section>
  );
}
