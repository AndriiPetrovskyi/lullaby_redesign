import { pageMetadata } from "../../src/lib/metadata.js";
import GaPageView from "../../src/components/GaPageView.jsx";
import TermsPageView from "../../src/views/TermsPage.jsx";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms & Conditions",
  description:
    "Lullaby's terms and conditions — ordering, payment, shipping, returns, and candle care.",
});

export default function TermsPage() {
  return (
    <main className="container">
      <GaPageView title={metadata.title} />
      <TermsPageView />
    </main>
  );
}
