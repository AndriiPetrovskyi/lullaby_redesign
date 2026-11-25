// About ("Our workshop" in the menu), from lullaby_ua's workshop page.
// Each section is its own component in src/components/about/.
import GaPageView from "../../src/components/GaPageView.jsx";
import IntroSection from "../../src/components/about/IntroSection.jsx";
import NoteSection from "../../src/components/about/NoteSection.jsx";
import StorySection from "../../src/components/about/StorySection.jsx";
import TeamSection from "../../src/components/about/TeamSection.jsx";
import { pageMetadata } from "../../src/lib/metadata.js";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Us",
  description:
    "The story behind Lullaby — handmade candles in gypsum vessels, poured with natural soy wax, with a handwritten message in a vial tucked inside every one.",
});

export default function AboutPage() {
  return (
    <main className="container">
      <GaPageView title={metadata.title} />
      <IntroSection />
      <StorySection />
      <NoteSection />
      <TeamSection />
    </main>
  );
}
