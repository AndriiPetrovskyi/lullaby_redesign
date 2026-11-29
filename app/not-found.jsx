// A page that doesn't exist (and a candle that's gone), as lullaby_ua's 404.
import Link from "next/link";
import GaPageView from "../src/components/GaPageView.jsx";
import MoreLink from "../src/components/MoreLink.jsx";
import { pageMetadata } from "../src/lib/metadata.js";
import styles from "./not-found.module.css";

export const metadata = pageMetadata({ path: "/404", title: "Page Not Found", noindex: true });

export default function NotFound() {
  return (
    <main className={`container ${styles.page}`}>
      <GaPageView title={metadata.title} />
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>
        This page hasn&apos;t been <span className={styles.accent}>poured</span> yet
      </h1>
      <p className={styles.lead}>
        The link may be out of date, or there&apos;s a typo in the address. All
        the candles are where they should be, though.
      </p>
      <MoreLink href="/products">Choose a candle</MoreLink>
      <Link href="/" className={styles.home}>
        Back to home
      </Link>
    </main>
  );
}
