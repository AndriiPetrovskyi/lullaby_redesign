"use client";

// "Order directly": the buyer writes to us and we arrange the payment.
import Modal from "../Modal.jsx";
import { InstagramIcon, MailIcon } from "../icons/SocialIcons.jsx";
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HANDLE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "../../config/contact.js";

export default function DirectOrderModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <p className="modal-title">Prefer a direct order?</p>
      <p className="body-text modal-text">
        Secure your order directly through us. Reach out via Instagram or Email,
        and we will quickly arrange your payment through PayPal or Payoneer. We
        usually reply within a few hours to finalize your handmade order.
      </p>
      <div className="modal-contacts">
        <a href={`mailto:${CONTACT_EMAIL}`} className="modal-contact-link">
          <MailIcon className="modal-contact-icon" />
          {CONTACT_EMAIL_HANDLE}
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="modal-contact-link">
          <InstagramIcon className="modal-contact-icon" />
          {INSTAGRAM_HANDLE}
        </a>
      </div>
    </Modal>
  );
}
