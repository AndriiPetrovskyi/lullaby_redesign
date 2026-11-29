// Text pages (terms, privacy, contact): a narrow column that's easy to read,
// as lullaby_ua's legal pages.
import styles from "./LegalPage.module.css";

export default function LegalPage({ title, updated, children }) {
  return (
    <article className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      {updated && <p className={styles.updated}>Last updated: {updated}</p>}
      <div className={styles.text}>{children}</div>
    </article>
  );
}
