// While a page is being prepared on the server (a candle opened for the first
// time): the vessel loader in the middle of the screen, as in lullaby_ua.
import PotLoader from "../src/components/PotLoader.jsx";

export default function Loading() {
  return (
    <main className="container page-loader">
      <PotLoader />
    </main>
  );
}
