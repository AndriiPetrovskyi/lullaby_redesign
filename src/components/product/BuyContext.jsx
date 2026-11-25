"use client";

// Everything the product page needs to sell: the note in the vial, the buy
// buttons' logic (card checkout or straight to PayPal), its analytics and
// funnel, the reviews, and the "Order directly" window. The buttons are
// spread over the page (top, sections, sticky bar), so they share it here.
//
// The analytics are unchanged from the old page: ViewContent / view_item on
// open; InitiateCheckout (its payload unchanged: the ad campaign optimizes
// for it) and begin_checkout with `button` and `payment_type` on a buy
// button; AddPaymentInfo / add_payment_info when leaving for PayPal;
// Contact / generate_lead on "Order directly".

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import RedirectNotice from "../RedirectNotice.jsx";
import { CHECKOUT_ENABLED, ORDERING_PAUSED } from "../../config/ordering.js";
import { useProductReviews } from "../../hooks/useProductReviews.js";
import { openCheckoutVisit } from "../../services/checkoutVisits.js";
import {
  createOrder,
  getCheckoutConfig,
  orderTrackingFields,
  readCheckoutDraft,
  redirectToPayment,
  saveCheckoutDraft,
} from "../../services/orders.js";
import { gaItem, trackGaEvent } from "../../utils/googleAnalytics.js";
import { trackEvent } from "../../utils/metaPixel.js";
import { getTrafficSource } from "../../utils/trafficSource.js";
import DirectOrderModal from "./DirectOrderModal.jsx";
import { BuyContext } from "./buyState.js";

// The PayPal click waits at most this long to be recorded in the funnel.
const VISIT_TIMEOUT_MS = 1500;

export function BuyProvider({ product, children }) {
  const router = useRouter();
  const reviews = useProductReviews(product.slug);
  // Visitors where card payments aren't allowed (Ukraine) pay with PayPal.
  const [cardAvailable, setCardAvailable] = useState(true);
  // Going straight to PayPal: null, or { method, error } while the order is
  // created (error set if that failed).
  const [payment, setPayment] = useState(null);
  const [isDirectOrderOpen, setIsDirectOrderOpen] = useState(false);

  // The note: the buyer's text, or the box ticked for a wish from Lullaby.
  // Kept from the checkout draft, so coming back from the payment page keeps it.
  const [note, setNoteText] = useState("");
  const [fromLullaby, setFromLullabyState] = useState(false);
  const [noteError, setNoteError] = useState("");
  const noteFieldRef = useRef(null);

  useEffect(() => {
    const draft = readCheckoutDraft(product.slug);
    if (draft?.giftNote) setNoteText(draft.giftNote);
    else if (draft?.fromLullaby) setFromLullabyState(true);
  }, [product.slug]);

  const setNote = (value) => {
    setNoteText(value);
    setNoteError("");
  };
  const setFromLullaby = (checked) => {
    setFromLullabyState(checked);
    setNoteText("");
    setNoteError("");
  };
  const hasNote = note.trim() !== "" || fromLullaby;

  // Back from PayPal via the browser's back button restores this page from
  // the back-forward cache, still showing "Taking you to PayPal…".
  useEffect(() => {
    const onPageShow = (event) => event.persisted && setPayment(null);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    if (!CHECKOUT_ENABLED) return;
    getCheckoutConfig()
      .then((config) => setCardAvailable(!config.cardUnavailableInRegion))
      .catch(() => {});
  }, []);

  useEffect(() => {
    trackEvent("ViewContent", {
      content_ids: [product.id],
      content_name: product.name,
      content_type: "product",
      value: product.price,
      currency: "USD",
    });
    trackGaEvent("view_item", gaItem(product));
  }, [product]);

  const isSoldOut = product.stock < 1;
  const isUnavailable = ORDERING_PAUSED || !CHECKOUT_ENABLED;
  const canBuy = !isUnavailable && !isSoldOut;
  const buyLabel = isUnavailable ? "Currently unavailable" : isSoldOut ? "Sold out" : null;

  // The note goes with the order; the cancel page and the checkout read it
  // from the draft.
  const saveNote = (giftNote, extra = {}) =>
    saveCheckoutDraft(product.slug, {
      ...readCheckoutDraft(product.slug),
      giftNote,
      fromLullaby: !giftNote,
      ...extra,
    });

  const payWithPayPal = async (giftNote) => {
    setPayment({ method: "paypal", error: null });
    try {
      // Recorded in our own funnel (admin → CheckoutVisit) next to the card
      // checkout visits; the order then moves it along.
      const checkoutVisitId = await Promise.race([
        openCheckoutVisit({
          productSlug: product.slug,
          paymentMethod: "paypal",
          ...getTrafficSource(),
        }),
        new Promise((resolve) => setTimeout(resolve, VISIT_TIMEOUT_MS, null)),
      ]);
      const order = await createOrder({
        productSlug: product.slug,
        quantity: 1,
        paymentMethod: "paypal",
        express: true,
        giftNote: giftNote || undefined,
        ...orderTrackingFields(),
        checkoutVisitId: checkoutVisitId ?? undefined,
      });
      // The cancel page links back here, not to the card checkout.
      saveNote(giftNote, { method: "paypal" });
      trackEvent("AddPaymentInfo", {
        content_ids: [product.id],
        content_name: product.name,
        value: product.price,
        currency: "USD",
      });
      trackGaEvent("add_payment_info", { ...gaItem(product), payment_type: "paypal" });
      redirectToPayment(order);
    } catch (err) {
      setPayment({ method: "paypal", error: err.message });
    }
  };

  // paymentMethod: "paypal" for the PayPal button, otherwise "Buy now".
  // giftNote: the note to send; without it, the one in the form, which must
  // be written or left to us first.
  const buy = (paymentMethod, giftNote) => {
    if (!canBuy || payment) return;
    if (giftNote === undefined) {
      if (!hasNote) {
        setNoteError("Write your note, or tick the box and we'll write one for you.");
        noteFieldRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        noteFieldRef.current?.focus({ preventScroll: true });
        return;
      }
      giftNote = fromLullaby ? "" : note.trim();
    }

    trackEvent("InitiateCheckout", {
      content_ids: [product.id],
      content_name: product.name,
      value: product.price,
      currency: "USD",
    });
    // GA4 splits clicks by the button pressed and by where it leads: "Buy
    // now" goes to PayPal too where cards aren't accepted (e.g. Ukraine).
    const goesToPayPal = paymentMethod === "paypal" || !cardAvailable;
    trackGaEvent("begin_checkout", {
      ...gaItem(product),
      button: paymentMethod === "paypal" ? "paypal" : "buy_now",
      payment_type: goesToPayPal ? "paypal" : "card",
    });
    if (goesToPayPal) {
      payWithPayPal(giftNote);
    } else {
      saveNote(giftNote);
      router.push(`/checkout/${product.slug}`);
    }
  };

  const openDirectOrder = () => {
    if (ORDERING_PAUSED) return;
    trackEvent("Contact", { content_name: product.name });
    trackGaEvent("generate_lead", gaItem(product));
    setIsDirectOrderOpen(true);
  };

  const value = {
    product,
    reviews,
    canBuy,
    buyLabel,
    isBusy: Boolean(payment),
    buy,
    hasNote,
    note,
    setNote,
    fromLullaby,
    setFromLullaby,
    noteError,
    noteFieldRef,
    openDirectOrder,
  };

  return (
    <BuyContext.Provider value={value}>
      {children}
      {payment && (
        <RedirectNotice
          paymentMethod={payment.method}
          error={payment.error}
          onClose={() => setPayment(null)}
        />
      )}
      <DirectOrderModal isOpen={isDirectOrderOpen} onClose={() => setIsDirectOrderOpen(false)} />
    </BuyContext.Provider>
  );
}
