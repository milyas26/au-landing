import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy · AU Studio by Hubbit",
  description: "When AU Studio plan payments qualify for a refund and how to request one.",
  alternates: pageAlternates("refund", "en"),
  openGraph: { locale: "en_US", url: "/en/refund", images: [OG_IMAGE] },
};

export default function RefundPage() {
  return (
    <LegalPage
      page="refund"
      lang="en"
      title="Refund Policy"
      updated="14 December 2026"
      intro={
        <p>You pay once for each paid AU Studio plan. Plans do not renew automatically, so there are no surprise renewal charges. This policy explains when you can get a refund.</p>
      }
    >
      <h2>1. Try before you buy</h2>
      <p>During prelaunch, every account gets all apps and features for free. There is nothing to buy. After prelaunch, the Free plan stays free forever and every new account gets a seven-day Pro trial without a card. Use that time to see whether AU Studio suits you before buying a plan.</p>

      <h2>2. When we issue refunds</h2>
      <p>We give a full refund in any of the following cases.</p>
      <ul>
        <li>We charged you twice for the same purchase.</li>
        <li>Your payment went through but your plan did not activate and we cannot activate it for you.</li>
        <li>An error in our system caused the charge.</li>
      </ul>
      <p>If a payment failed or you cancelled it at checkout but money left your account, the payment provider usually returns it automatically. Contact us if you have not received it.</p>

      <h2>3. What we do not refund</h2>
      <ul>
        <li>Plans that are active and usable, including any unused days.</li>
        <li>Purchases you cancel because you changed your mind after activation.</li>
        <li>Payments for accounts suspended for violating the Terms and Conditions.</li>
      </ul>

      <h2>4. How to request a refund</h2>
      <ol>
        <li>Email <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a> from the address associated with your AU Studio account within seven days of payment.</li>
        <li>Include the plan name, payment date, order number or proof of payment from checkout, and the reason for your request.</li>
        <li>We review your request and reply within three business days.</li>
        <li>If approved, we refund your original payment method where possible, or a bank account in your name, within 14 business days. We deactivate the plan covered by that payment.</li>
      </ol>
    </LegalPage>
  );
}
