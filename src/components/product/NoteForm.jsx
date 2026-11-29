"use client";

// The top of the product page: the note in the vial and the buy buttons.
// Either the buyer writes the note or ticks the box for a wish from us;
// without one of them the buttons ask for it.
import { ORDERING_PAUSED, CHECKOUT_ENABLED } from "../../config/ordering.js";
import { PayPalLogo, SecureCheckoutBox } from "../PaymentMethods.jsx";
import { NOTE_MAX_LENGTH, useBuy } from "./buyState.js";
import styles from "./ProductPage.module.css";

export default function NoteForm() {
  const {
    canBuy,
    buyLabel,
    isBusy,
    buy,
    note,
    setNote,
    fromLullaby,
    setFromLullaby,
    noteError,
    noteFieldRef,
    openDirectOrder,
  } = useBuy();

  return (
    <div className={styles.form}>
      {canBuy && (
        <>
          <label htmlFor="note" className={styles.label}>
            Your note
          </label>
          <textarea
            id="note"
            ref={noteFieldRef}
            className={noteError ? `${styles.textarea} ${styles.textareaError}` : styles.textarea}
            aria-invalid={Boolean(noteError)}
            aria-describedby={noteError ? "note-error" : undefined}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={NOTE_MAX_LENGTH}
            rows={3}
            disabled={fromLullaby}
            placeholder="We'll copy it by hand and put it in the vial"
          />
          <div className={styles.underField}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={fromLullaby}
                onChange={(event) => setFromLullaby(event.target.checked)}
              />
              I&apos;d rather not write: add a note with a wish from Lullaby
            </label>
            <p className={styles.counter}>
              {note.length} / {NOTE_MAX_LENGTH}
            </p>
          </div>
          {noteError && (
            <p id="note-error" className={styles.noteError} role="alert">
              {noteError}
            </p>
          )}
        </>
      )}

      <button
        type="button"
        className={styles.button}
        onClick={() => buy()}
        disabled={!canBuy || isBusy}
      >
        {buyLabel ?? "Buy now"}
      </button>
      {canBuy && (
        <button
          type="button"
          className={styles.paypal}
          onClick={() => buy("paypal")}
          disabled={isBusy}
          aria-label="Pay with PayPal"
        >
          <span aria-hidden="true">Pay with</span> <PayPalLogo />
        </button>
      )}
      {CHECKOUT_ENABLED && <SecureCheckoutBox />}
      {!ORDERING_PAUSED && (
        <p className={styles.direct}>
          Prefer another way to pay?{" "}
          <button type="button" className={styles.directButton} onClick={openDirectOrder}>
            Order directly
          </button>
        </p>
      )}
    </div>
  );
}
