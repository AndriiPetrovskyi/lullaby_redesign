"use client";

// Scrolls up to the note field and puts the cursor in it.
import moreLinkStyles from "../MoreLink.module.css";
import { useBuy } from "./buyState.js";
import styles from "./ScrollToNoteButton.module.css";

export default function ScrollToNoteButton({ children }) {
  const { canBuy, noteFieldRef } = useBuy();
  if (!canBuy) return null;

  function handleClick() {
    const field = noteFieldRef.current;
    field?.scrollIntoView({ behavior: "smooth", block: "center" });
    field?.focus({ preventScroll: true });
  }

  return (
    <button type="button" onClick={handleClick} className={`${moreLinkStyles.link} ${styles.button}`}>
      {children}
    </button>
  );
}
