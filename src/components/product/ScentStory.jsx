"use client";

// The scent's description: the start, and "Read more" for the rest.
import { useState } from "react";
import styles from "./ScentStory.module.css";

const SHORT_LENGTH = 160;

function shorten(text) {
  const cut = text.slice(0, SHORT_LENGTH);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—–-]+$/, "") + "…";
}

export default function ScentStory({ text }) {
  const [open, setOpen] = useState(false);
  if (!text) return null;
  const isLong = text.length > SHORT_LENGTH;
  return (
    <div className={styles.story}>
      <p className={styles.text}>{isLong && !open ? shorten(text) : text}</p>
      {isLong && (
        <button type="button" className={styles.toggle} onClick={() => setOpen(!open)}>
          {open ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}
