import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions · AU Studio by Hubbit",
  description: "The rules for using AU Studio, including accounts, your work, plans and limits on liability.",
  alternates: pageAlternates("terms", "en"),
  openGraph: { locale: "en_US", url: "/en/terms", images: [OG_IMAGE] },
};

export default function TermsPage() {
  return (
    <LegalPage
      page="terms"
      lang="en"
      title="Terms & Conditions"
      updated="31 December 2026"
      intro={
        <p>These terms govern your use of AU Studio at hubbit.city and app.hubbit.city. Hubbit operates AU Studio. By signing in or using AU Studio, you agree to these terms.</p>
      }
    >
      <h2>1. About AU Studio</h2>
      <p>AU Studio is a writing studio for alternate universe (AU) stories told through phone screens. You create characters, chapters, scenes and blocks. An iPhone simulator displays them as chats, social media posts, calls, notifications and other screens you can download as images.</p>
      <p>Every screen in the simulator is a simulation for fiction. AU Studio has no affiliation with, sponsorship from or endorsement by Apple, Meta (WhatsApp, Instagram, Facebook, Messenger, Threads), X, TikTok, Google (YouTube), LINE, Kakao, Telegram, Discord, Snapchat, LinkedIn, Pinterest, Gojek, Grab, Shopee, Bumble, Tinder, Zoom, OpenAI or any other brand owner shown. Names and logos belong to their respective owners.</p>

      <h2>2. Accounts</h2>
      <ul>
        <li>Sign in with your Google account. We create your AU Studio account automatically the first time you sign in.</li>
        <li>You can open the demo workspace without an account. It is read-only.</li>
        <li>On the laptop version, you can also write without an account, up to one workspace with one chapter, one scene and five blocks. This workspace is stored only in the browser you use until you move it to your account.</li>
        <li>To write beyond those limits, or to create a workspace on the phone version, you need to sign in.</li>
        <li>If you are under 18, use AU Studio with the knowledge and permission of a parent or guardian.</li>
        <li>Keep your Google account secure. We treat activity on your account as your own.</li>
      </ul>

      <h2>3. Your work</h2>
      <ul>
        <li>You retain ownership of the stories, characters, text and images you create or upload.</li>
        <li>You give us limited permission to store, process and display your work to you only as needed to run AU Studio, such as syncing workspaces across devices and generating downloadable images.</li>
        <li>We will not use your work for promotion without your permission.</li>
        <li>You are responsible for ensuring you have the right to use the images and materials you upload.</li>
      </ul>

      <h2>4. Prohibited uses</h2>
      <p>AU Studio is for fiction. You must not use it for any of the following purposes.</p>
      <ul>
        <li>Presenting fabricated screenshots as genuine evidence, including for fraud, extortion, defamation or spreading hoaxes.</li>
        <li>Impersonating real people or institutions to mislead others.</li>
        <li>Bullying, harassing or sharing other people’s personal data.</li>
        <li>Creating sexual content involving children or any other content that violates Indonesian law.</li>
        <li>Disrupting, overloading or attempting to break into the service.</li>
      </ul>
      <p>If real people inspire your characters, clearly label your story as fiction when sharing it. We may suspend accounts that violate this section.</p>

      <h2>5. Plans and payments</h2>
      <ul>
        <li><b>During prelaunch</b>, all apps and features are free for every account until the official launch, with up to five workspaces per account. The plan terms below apply after prelaunch ends.</li>
        <li>The Free plan is free forever. It includes WhatsApp, notifications, the lock screen and basic iPhone apps such as Phone, Photos, Notes and Calendar. It limits the number of workspaces and adds a small watermark to downloaded images.</li>
        <li>Plus allows up to 10 workspaces. Pro and Annual have no limit for normal use. To prevent abuse, each account can store at most 200 workspaces.</li>
        <li>New accounts get a seven-day Pro trial without a card.</li>
        <li>You pay once for a fixed term. Paid plans <b>do not renew automatically</b>. The in-app pricing page shows prices and plan features at purchase. The promo price applies to each account’s first purchase of each plan (Plus, Pro and Annual). After that the regular price applies.</li>
        <li>Our official payment partners process payments. AU Studio does not store your card or bank account details.</li>
        <li>Your workspaces remain available after your plan expires. You can still view and download blocks from apps outside your current plan, but you cannot edit them.</li>
        <li>The rules on the in-app Referral page govern creator codes and referral bonuses.</li>
        <li>Our <Link href="/en/refund">Refund Policy</Link> governs refunds.</li>
      </ul>

      <h2>6. Service availability</h2>
      <p>We work to keep AU Studio running but cannot guarantee uninterrupted service. We may change, add or discontinue features. Back up your work regularly using the Export Workspace feature.</p>

      <h2>7. Limits on liability</h2>
      <p>We provide AU Studio as is. To the extent permitted by law, we are not liable for indirect losses arising from use of the service, including loss of data stored only in your browser. We are also not responsible for how you or others use images made with AU Studio.</p>

      <h2>8. Ending your use of the service</h2>
      <p>You can delete your account at any time from the Account page. We may suspend or close accounts that violate these terms. Our <Link href="/en/privacy">Privacy Policy</Link> explains how we handle data after account deletion.</p>

      <h2>9. Changes to these terms</h2>
      <p>We may update these terms. The date at the top of this page identifies the latest version. We will notify you in the app before significant changes take effect.</p>

      <h2>10. Governing law and contact</h2>
      <p>The laws of the Republic of Indonesia govern these terms. Send questions about them to <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a>.</p>
    </LegalPage>
  );
}
