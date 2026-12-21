import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy · AU Studio by Hubbit",
  description: "What AU Studio stores, why we use it, who processes it and how to delete it.",
  alternates: pageAlternates("privacy", "en"),
  openGraph: { locale: "en_US", url: "/en/privacy", images: [OG_IMAGE] },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      page="privacy"
      lang="en"
      title="Privacy Policy"
      updated="21 December 2026"
      intro={
        <p>This policy explains what data AU Studio collects, how we use it and the choices you have. Hubbit is the data controller. We prepared this policy in accordance with Indonesian Law No. 27 of 2022 on Personal Data Protection.</p>
      }
    >
      <h2>1. Data we collect</h2>
      <h3>When you sign in with Google</h3>
      <ul>
        <li>Your Google account name, email address and profile picture.</li>
        <li>Any replacement profile picture you choose on the Account page.</li>
      </ul>
      <h3>Your work</h3>
      <ul>
        <li>The workspaces, chapters, scenes, characters, blocks and notes you create.</li>
        <li>Images you upload to your workspace.</li>
      </ul>
      <h3>Plans and payments</h3>
      <ul>
        <li>The plan you buy, amount, time, payment status and payment method you select at checkout.</li>
        <li>Creator codes you use or share and the bonuses they generate.</li>
        <li>We do not receive or store card numbers, bank account numbers or PINs.</li>
      </ul>
      <h3>Technical data</h3>
      <ul>
        <li>Server logs, including IP addresses, timestamps and requested URLs, for security and troubleshooting.</li>
        <li>Your browser stores working copies of workspaces, sign-in status and display preferences on your device using IndexedDB and local storage.</li>
        <li>
          Visit statistics, such as pages viewed, referring site, country and device type, to see which parts are used and what needs work.
          We record them with Umami on our own server, without cookies, unlinked from your account, and share them with no one.
        </li>
      </ul>
      <p>AU Studio uses no ads, ad trackers or third-party analytics tools. We do not sell your personal data.</p>

      <h2>2. How we use your data</h2>
      <ul>
        <li>Create and manage your account.</li>
        <li>Save and sync workspaces across devices.</li>
        <li>Activate plans, process payments and calculate referral bonuses.</li>
        <li>Send in-app reminders, for instance when your plan is about to expire.</li>
        <li>Keep the service secure and handle reports of abuse.</li>
      </ul>

      <h2>3. Who else processes your data</h2>
      <ul>
        <li>Google (Firebase Authentication) handles Google sign-in.</li>
        <li>Licensed payment service providers process payments.</li>
        <li>Our server and cloud storage providers store accounts, workspaces, images and backups.</li>
        <li>Cloudflare serves hubbit.city and app.hubbit.city.</li>
      </ul>
      <p>We share data with other parties only when required by law.</p>

      <h2>4. When you are signed out</h2>
      <p>If you have not signed in, your workspace stays in the browser you use. We do not send it to our servers. Clearing browser data deletes that workspace.</p>

      <h2>5. How long we keep your data</h2>
      <ul>
        <li>We retain your data while your account is active.</li>
        <li>When you delete your account from the Account page, we deactivate it and make its workspaces inaccessible. You can restore it by signing in again with the same Google account.</li>
        <li>For permanent deletion, send a request to <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a> from the email address associated with your account.</li>
        <li>We may retain payment records longer if tax or accounting rules require it.</li>
      </ul>

      <h2>6. Your rights</h2>
      <p>You have the right to do the following.</p>
      <ul>
        <li>Access your data and obtain a copy. You can export your workspaces yourself as .hubbit files, which you can import back into AU Studio. For a copy you can read outside AU Studio, such as JSON, email us at the address below.</li>
        <li>Correct inaccurate data.</li>
        <li>Request deletion of your data.</li>
        <li>Withdraw consent by stopping use of the service and deleting your account.</li>
      </ul>
      <p>Send requests to <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a>. We respond within 72 hours in accordance with the Personal Data Protection Law.</p>

      <h2>7. Security</h2>
      <p>AU Studio uses HTTPS and regularly backs up server data. No system is completely secure. If a data breach affects you, we will notify you as required by law.</p>

      <h2>8. Changes to this policy</h2>
      <p>We may update this policy. The date at the top of this page identifies the latest version.</p>
    </LegalPage>
  );
}
