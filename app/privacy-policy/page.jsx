import { pageMetadata } from "../../src/lib/metadata.js";
import GaPageView from "../../src/components/GaPageView.jsx";
import PrivacyPolicyPageView from "../../src/views/PrivacyPolicyPage.jsx";

export const metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy",
  description:
    "How Lullaby collects, uses, and protects your information — including analytics and advertising cookies.",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="container">
      <GaPageView title={metadata.title} />
      <PrivacyPolicyPageView />
    </main>
  );
}
