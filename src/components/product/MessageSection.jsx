// The note in the vial, with a link up to the note field.
import ImageFrame from "../ImageFrame.jsx";
import ScrollToNoteButton from "./ScrollToNoteButton.jsx";
import styles from "./MessageSection.module.css";

export default function MessageSection() {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <div className={styles.text}>
          <h2 className={styles.title}>
            A few words from <span className={styles.accent}>you</span>
          </h2>
          <p className={styles.subtitle}>
            Write your message and we&apos;ll copy it by hand and put it in a
            small glass vial. Not sure what to write? We&apos;ll pick one of our
            own notes: warm, witty or just right.
          </p>
          <p className={styles.facts}>up to 100 characters · handwritten · in a corked vial</p>
          <ScrollToNoteButton>Write your note</ScrollToNoteButton>
        </div>
        <ImageFrame
          src="/images/note-vial.jpg"
          alt="A corked glass vial and handwritten notes"
          width="420px"
          height="520px"
          mobileWidth="100%"
          mobileRatio="4/5"
          x={60}
          y={45}
          sizes="(max-width: 767px) 100vw, 420px"
        />
      </div>
    </section>
  );
}
