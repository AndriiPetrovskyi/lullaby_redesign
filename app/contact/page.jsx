import { pageMetadata } from "../../src/lib/metadata.js";
import GaPageView from "../../src/components/GaPageView.jsx";
import ContactPageView from "../../src/views/ContactPage.jsx";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us",
  description:
    "Get in touch with Lullaby — questions about orders, direct orders, shipping, or anything else.",
});

export default function ContactPage() {
  return (
    <main className="container">
      <GaPageView title={metadata.title} />
      <ContactPageView />
    </main>
  );
}
