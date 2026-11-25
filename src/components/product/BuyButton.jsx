"use client";

// A buy button further down the page. With the note already written (or left
// to us) at the top, it buys; otherwise a small window asks for the note.
import { useRef, useState } from "react";
import moreLinkStyles from "../MoreLink.module.css";
import { NOTE_MAX_LENGTH, useBuy } from "./buyState.js";
import formStyles from "./ProductPage.module.css";
import styles from "./BuyButton.module.css";

export default function BuyButton({ children, className }) {
  const { canBuy, isBusy, buy, hasNote, setNote } = useBuy();
  const dialogRef = useRef(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  if (!canBuy) return null;

  function handleClick() {
    if (hasNote) {
      buy();
      return;
    }
    setText("");
    setError("");
    dialogRef.current.showModal();
  }

  function handleConfirm() {
    if (text.trim() === "") {
      setError("Write a few words, or choose a note from Lullaby.");
      return;
    }
    dialogRef.current.close();
    setNote(text.trim());
    buy(undefined, text.trim());
  }

  function handleFromUs() {
    dialogRef.current.close();
    buy(undefined, "");
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={isBusy}
        className={className || `${moreLinkStyles.link} ${styles.trigger}`}
      >
        {children}
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
        aria-labelledby="buy-dialog-title"
      >
        <div className={styles.content}>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current.close()}
            aria-label="Close"
          >
            ✕
          </button>
          <h2 id="buy-dialog-title" className={styles.title}>
            What should the note say?
          </h2>
          <p className={styles.text}>
            We&apos;ll copy your words by hand and put them in a small glass vial
            next to the candle.
          </p>
          <textarea
            className={formStyles.textarea}
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setError("");
            }}
            maxLength={NOTE_MAX_LENGTH}
            rows={3}
            aria-label="Your note"
            autoFocus
          />
          <p className={styles.counter}>
            {text.length} / {NOTE_MAX_LENGTH}
          </p>
          <button type="button" className={formStyles.button} onClick={handleConfirm}>
            Add the note and buy
          </button>
          {error && <p className={formStyles.error}>{error}</p>}
          <button type="button" className={styles.fromUs} onClick={handleFromUs}>
            I&apos;d rather not write: add a note from Lullaby
          </button>
        </div>
      </dialog>
    </>
  );
}
