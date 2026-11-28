"use client";

// A gallery photo over the whole screen: arrows, swipe, ← → keys; Esc, ×
// or a tap beside the photo closes it.
import { useEffect, useRef, useState } from "react";
import LoadingImage from "../LoadingImage.jsx";
import styles from "./PhotoZoom.module.css";

export default function PhotoZoom({ item, number, count, onPrev, onNext, onClose }) {
  const dialogRef = useRef(null);
  const [touchStartX, setTouchStartX] = useState(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onPrev, onNext]);

  function handleClick(event) {
    if (event.target === event.currentTarget || event.target.dataset.empty) onClose();
  }

  function handleTouchStart(event) {
    // One finger only: two are a pinch zoom.
    setTouchStartX(event.touches.length === 1 ? event.touches[0].clientX : null);
  }

  function handleTouchEnd(event) {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (distance < -50) onNext();
    if (distance > 50) onPrev();
    setTouchStartX(null);
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onClose}
      onClick={handleClick}
      aria-label="Photo on the whole screen"
    >
      <div className={styles.stage} data-empty="true" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        {/* key: a new photo gets its own loader */}
        <div key={item.src} className={styles.photoBox} data-empty="true">
          <LoadingImage
            src={item.src}
            alt={item.alt}
            fill
            sizes="100vw"
            className={item.type === "cutout" ? styles.cutout : styles.photo}
          />
        </div>
      </div>

      <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
        ✕
      </button>

      {count > 1 && (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={onPrev} aria-label="Previous photo">
            ←
          </button>
          <span className={styles.counter}>
            {String(number).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button type="button" className={styles.arrow} onClick={onNext} aria-label="Next photo">
            →
          </button>
        </div>
      )}
    </dialog>
  );
}
