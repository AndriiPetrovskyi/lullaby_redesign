"use client";

// The reviews (from the backend, loaded in the browser): the rating above
// the name, and the list after the sections. Both hide without reviews.
import dynamic from "next/dynamic";
import { ReviewsSummaryLink } from "../ProductReviews.jsx";
import { useBuy } from "./buyState.js";

// It measures the window, so it only renders in the browser.
const ProductReviews = dynamic(() => import("../ProductReviews.jsx"), { ssr: false });

export function ReviewsSummary() {
  return <ReviewsSummaryLink reviews={useBuy().reviews} />;
}

export default function Reviews() {
  return <ProductReviews reviews={useBuy().reviews} />;
}
