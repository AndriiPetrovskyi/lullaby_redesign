// About, section 3: the handwritten note. Square photo on the left, text on
// the right; on a phone the photo comes first.
import ImageFrame from "../ImageFrame.jsx";
import styles from "./NoteSection.module.css";

export default function NoteSection() {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <ImageFrame
          src="/images/note-handwriting.jpg"
          alt="A hand writing a note with a pen on a small sheet of paper"
          width="480px"
          ratio="1/1"
          mobileWidth="100%"
          sizes="(max-width: 767px) 100vw, 480px"
        />

        <div className={styles.text}>
          <h2 className={styles.title}>
            {/* &nbsp; keeps "for you" on one line */}
            A gift that <span className={styles.accent}>speaks</span> for&nbsp;you
          </h2>
          <p className={styles.subtitle}>
            We wanted to add one more special detail: a handwritten note. Now
            you can leave your own wish, a confession, warm words or even a
            little joke only the two of you will get.
            <br />
            The scent sets the mood, and the note says exactly what you want
            to say.
          </p>
        </div>
      </div>
    </section>
  );
}
