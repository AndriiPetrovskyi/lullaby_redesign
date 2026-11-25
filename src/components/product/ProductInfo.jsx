// Details, shipping, payment and returns, each opening in place.
import {
  DAMAGE_REPORT_HOURS,
  DELIVERY_TIME,
  DISPATCH_TIME,
  FREE_SHIPPING_REGIONS,
  MOR_DISCLAIMER,
  RETURN_WINDOW_DAYS,
} from "../../config/contact.js";
import styles from "./ProductPage.module.css";

const SECTIONS = [
  {
    title: "Details",
    rows: [
      ["Burn time", "Approx. 40 hours"],
      ["Vessel", "Hand-finished gypsum, sealed and washable"],
      ["Wick", "Cotton"],
      ["Wax", "Soy"],
      ["Size", "3.9 × 3.9 in (10 × 10 cm)"],
    ],
  },
  {
    title: "Shipping & Delivery",
    content: `Free shipping to ${FREE_SHIPPING_REGIONS}. Orders ship within ${DISPATCH_TIME}; delivery typically takes ${DELIVERY_TIME} depending on location.`,
  },
  {
    title: "Payment",
    content: `Pay by card (including Apple Pay and Google Pay, where available) or PayPal. ${MOR_DISCLAIMER}`,
  },
  {
    title: "Returns & Damaged Items",
    content: `We accept returns within ${RETURN_WINDOW_DAYS} days of delivery. If your item arrives damaged, contact us within ${DAMAGE_REPORT_HOURS} hours for a replacement.`,
  },
];

export default function ProductInfo() {
  return (
    <div className={styles.info2}>
      {SECTIONS.map((section) => (
        <details key={section.title} className={styles.detail}>
          <summary className={styles.detailTitle}>{section.title}</summary>
          {section.rows ? (
            <dl className={styles.detailRows}>
              {section.rows.map(([label, value]) => (
                <div key={label} className={styles.detailRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className={styles.detailText}>{section.content}</p>
          )}
        </details>
      ))}
    </div>
  );
}
