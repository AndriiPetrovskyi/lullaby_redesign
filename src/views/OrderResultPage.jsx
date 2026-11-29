import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import GaPageView from "../components/GaPageView.jsx";
import MoreLink from "../components/MoreLink.jsx";
import PotLoader from "../components/PotLoader.jsx";
import { CONTACT_EMAIL, DISPATCH_TIME, DELIVERY_TIME } from "../config/contact.js";
import { getOrderStatus, readCheckoutDraft } from "../services/orders.js";
import { trackEvent } from "../utils/metaPixel.js";
import styles from "./OrderResultPage.module.css";

const POLL_INTERVAL_MS = 2000;
const POLL_ATTEMPTS = 15;
const PAID_STATUSES = ["PAID", "SHIPPED"];

// The browser half of the Meta Purchase event; the backend sends the server half
// with the same id when the payment notification arrives.
function trackPurchaseOnce(order) {
  const key = `purchase-tracked-${order.id}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // storage unavailable — Meta still dedupes by event id
  }
  trackEvent(
    "Purchase",
    {
      content_ids: [order.productId],
      content_name: order.productName,
      content_type: "product",
      num_items: order.quantity,
      value: order.total,
      currency: order.currency,
      order_id: String(order.number),
    },
    { eventId: `purchase-${order.id}` },
  );
  // GA4's "purchase" comes only from the backend (Measurement Protocol, with
  // this visitor's client/session ids): GA doesn't reliably merge a browser
  // and a server purchase with the same transaction_id, so sending both
  // could double the revenue.
}

function useOrder(orderId, { poll }) {
  const [order, setOrder] = useState(null);
  const [state, setState] = useState(orderId ? "loading" : "missing");

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    let attempts = 0;
    let timer;

    const load = async () => {
      attempts += 1;
      try {
        const data = await getOrderStatus(orderId);
        if (cancelled) return;
        if (!data) return setState("missing");
        setOrder(data);
        if (PAID_STATUSES.includes(data.status)) return setState("paid");
        if (data.status === "REFUNDED" || data.status === "CANCELLED") {
          return setState("closed");
        }
        if (poll && attempts < POLL_ATTEMPTS) {
          timer = setTimeout(load, POLL_INTERVAL_MS);
        } else {
          setState("pending");
        }
      } catch {
        if (!cancelled) setState("pending");
      }
    };
    load();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [orderId, poll]);

  return { order, state };
}

export function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const { order, state } = useOrder(searchParams.get("order"), { poll: true });

  useEffect(() => {
    if (state === "paid" && order) {
      trackPurchaseOnce(order);
    }
  }, [state, order]);

  return (
    <main className={`container ${styles.page}`}>
      <GaPageView title="Thank you | Lullaby" />
      {state === "loading" && (
        <>
          <PotLoader />
          <h1 className={styles.title}>Confirming your payment…</h1>
          <p className={styles.lead} role="status">
            This usually takes a few seconds. Please keep this page open.
          </p>
        </>
      )}

      {state === "paid" && order && (
        <>
          <p className={styles.label}>Order #{order.number}</p>
          <h1 className={styles.title}>
            Thank you for your <span className={styles.accent}>order</span>!
          </h1>
          <div className={styles.text}>
            <p>
              Your payment went through and your order is confirmed:{" "}
              {order.quantity} × {order.productName}, ${order.total.toFixed(2)} {order.currency}.
            </p>
            <p>
              We&apos;ll pour, pack and ship it within {DISPATCH_TIME}; delivery
              takes {DELIVERY_TIME}. You&apos;ll get a payment receipt by email,
              and we&apos;ll send your tracking number once it ships. The charge
              will appear as &ldquo;WESTERN BID&rdquo; on your card or PayPal
              statement: they are our payment partner.
            </p>
            <p>
              Questions? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
              and mention your order number.
            </p>
          </div>
          <div className={styles.actions}>
            <MoreLink href="/products">Continue shopping</MoreLink>
          </div>
        </>
      )}

      {(state === "pending" || state === "closed" || state === "missing") && (
        <>
          {order && <p className={styles.label}>Order #{order.number}</p>}
          <h1 className={styles.title}>We&apos;re checking your payment</h1>
          <div className={styles.text}>
            <p>
              We haven&apos;t received the payment confirmation yet. If you
              completed the payment, you&apos;ll get a receipt by email and
              we&apos;ll confirm your order shortly: there&apos;s no need to pay
              again.
            </p>
            <p>
              Not sure it went through? Write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              {order ? ` with order number #${order.number}` : ""} and we&apos;ll
              check for you.
            </p>
          </div>
        </>
      )}
    </main>
  );
}

export function OrderCancelledPage() {
  const searchParams = useSearchParams();
  const { order } = useOrder(searchParams.get("order"), { poll: false });

  return (
    <main className={`container ${styles.page}`}>
      <GaPageView title="Payment cancelled | Lullaby" />
      <h1 className={styles.title}>
        Payment <span className={styles.accent}>cancelled</span>
      </h1>
      <div className={styles.text}>
        <p>No payment was taken. Your candle is still waiting for you.</p>
        <p>
          Unsure about the payment page? It&apos;s run by our payment partner
          Western Bid through Stripe, which is why you see their name there and
          on your statement. Prefer PayPal? There&apos;s a PayPal button on the
          checkout page too.
        </p>
      </div>
      <div className={styles.actions}>
        {/* PayPal goes straight from the product page, so it leads back
            there; card buyers go back to the checkout. */}
        {order &&
          (readCheckoutDraft(order.productSlug)?.method === "paypal" ? (
            <MoreLink href={`/products/${order.productSlug}`}>Back to {order.productName}</MoreLink>
          ) : (
            <MoreLink href={`/checkout/${order.productSlug}`}>Back to checkout</MoreLink>
          ))}
        <Link href="/products" className={styles.quiet}>
          Browse all scents
        </Link>
      </div>
      <p className={styles.note}>
        Something not working? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
        and we&apos;ll help.
      </p>
    </main>
  );
}
