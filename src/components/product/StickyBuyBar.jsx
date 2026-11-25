"use client";

// A bar at the bottom of the screen with the buy button, once the top of the
// page has scrolled away and until the footer shows.
import { useEffect, useState } from "react";
import BuyButton from "./BuyButton.jsx";
import { useBuy } from "./buyState.js";
import styles from "./StickyBuyBar.module.css";

export default function StickyBuyBar() {
  const { product, canBuy } = useBuy();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const buyBox = document.getElementById("buy-box");
    const footer = document.querySelector("footer");
    if (!buyBox || !footer) return;
    let buyBoxPassed = false;
    let footerOnScreen = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === buyBox) {
          buyBoxPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        } else {
          footerOnScreen = entry.isIntersecting;
        }
      }
      setIsVisible(buyBoxPassed && !footerOnScreen);
    });
    observer.observe(buyBox);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (!canBuy) return null;

  return (
    <div
      className={isVisible ? `${styles.bar} ${styles.visible}` : styles.bar}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <div className={styles.inner}>
        <span className={styles.name}>{product.name}</span>
        <BuyButton className={styles.button}>Buy the gift</BuyButton>
      </div>
    </div>
  );
}
