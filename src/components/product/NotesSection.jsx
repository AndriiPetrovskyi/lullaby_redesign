// The scent: a photo (the admin's "Scent photo", or the main photo), the
// description and the notes (top, heart, base).
import ImageFrame from "../ImageFrame.jsx";
import ScentStory from "./ScentStory.jsx";
import styles from "./NotesSection.module.css";

export default function NotesSection({ product }) {
  const notes = product.fragranceNotes;
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <ImageFrame
          src={product.scentImage ?? product.image}
          alt={`${product.name} with the ingredients of its scent`}
          width="560px"
          height="420px"
          mobileWidth="100%"
          mobileRatio="4/3"
          sizes="(max-width: 767px) 100vw, 560px"
        />
        <div className={styles.text}>
          <h2 className={styles.title}>
            The <span className={styles.accent}>scent</span>
          </h2>
          <ScentStory text={product.description} />
          {notes && (
            <dl className={styles.notes}>
              <div className={styles.level}>
                <dt>Top</dt>
                <dd>{notes.top}</dd>
              </div>
              <div className={styles.level}>
                <dt>Heart</dt>
                <dd>{notes.heart}</dd>
              </div>
              <div className={styles.level}>
                <dt>Base</dt>
                <dd>{notes.base}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
