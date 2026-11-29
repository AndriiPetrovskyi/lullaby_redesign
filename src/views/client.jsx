"use client";

// Pages that read the browser (sessionStorage, the address) on their first
// render, so they render in the browser only: the card checkout and the
// pages after the payment page. Until they load, the vessel loader holds
// the page's height, so the footer doesn't jump.
import dynamic from "next/dynamic";
import PotLoader from "../components/PotLoader.jsx";

function PageLoader() {
  return (
    <main className="container page-loader">
      <PotLoader />
    </main>
  );
}

function clientOnly(load) {
  return dynamic(load, { ssr: false, loading: PageLoader });
}

export const CheckoutView = clientOnly(() => import("./CheckoutPage.jsx"));
export const OrderSuccessView = clientOnly(() =>
  import("./OrderResultPage.jsx").then((m) => m.OrderSuccessPage),
);
export const OrderCancelledView = clientOnly(() =>
  import("./OrderResultPage.jsx").then((m) => m.OrderCancelledPage),
);
