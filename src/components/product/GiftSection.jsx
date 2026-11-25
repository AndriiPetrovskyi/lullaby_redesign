// The gift box: everything already put together.
import LoadingImage from "../LoadingImage.jsx";
import BuyButton from "./BuyButton.jsx";
import styles from "./GiftSection.module.css";

export default function GiftSection() {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <LoadingImage
          src="/images/gift-boxes.png"
          alt="Two open black Lullaby boxes, each with a candle in its vessel and a vial with a note"
          width={1600}
          height={1600}
          sizes="(max-width: 767px) 100vw, 50vw"
          className={styles.photo}
        />
        <div className={styles.text}>
          <h2 className={styles.title}>
            All that&apos;s left is to <span className={styles.accent}>give it</span>
          </h2>
          <p className={styles.subtitle}>
            The candle, your message in the vial and a stylish black box, all
            put together as a ready gift. Nothing more to buy or wrap. Just pick
            a scent and add a few personal words.
          </p>
          <p className={styles.facts}>black box · candle in its insert · no price inside</p>
          <BuyButton>Buy the gift</BuyButton>
        </div>
      </div>
    </section>
  );
}
