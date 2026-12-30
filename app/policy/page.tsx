import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { shareMetadata } from "@/lib/metadata";
import { OPERATOR } from "@/lib/site";

const TITLE = "Privacy policy";
const DESCRIPTION =
  "How VibeReference handles your data, in plain words. No accounts, no forms, no cookies for tracking. Only anonymous page-view counts.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...shareMetadata({ title: `${TITLE} | VibeReference`, description: DESCRIPTION, path: "/policy" }),
};

export default function PolicyPage() {
  return (
    <LegalPage title="Privacy policy" updated="December 29, 2026">
      <h2>Who runs this site</h2>
      <p>
        VibeReference is run by {OPERATOR.name} (we, us). This page says what data we collect
        when you visit, why, and who sees it.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>You don&apos;t need an account. There are no sign-up or contact forms.</li>
        <li>We don&apos;t sell your data. We don&apos;t show ads.</li>
        <li>We count page views to see which articles help people. That is all.</li>
      </ul>

      <h2>What we collect</h2>
      <p>
        <strong>Page-view counts.</strong> We use Cloudflare Web Analytics to count page views.
        It tells us which page was viewed, which site sent you here, your country, and your device and browser type.
        It does not use cookies. It does not tell us your name or email.
      </p>
      <p>
        <strong>Basic web logs.</strong> Like every website, the company that hosts the site sees
        your IP address and browser details when your browser asks for a page. They use this to
        send you the page and to block attacks.
      </p>
      <p>
        <strong>Search.</strong> The search box runs in your browser. What you type is not sent
        to us.
      </p>

      <h2>Why we collect it</h2>
      <p>
        To know which articles people read, so we can fix and improve them. And to keep the site
        fast and safe.
      </p>

      <h2>Who we share it with</h2>
      <p>
        Only Cloudflare, the company that runs the site for us. It hosts the pages and counts the
        page views. We don&apos;t sell or rent data to anyone.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Page-view counts are kept for the time our analytics plan allows. We may keep copies of
        these anonymous counts in our own storage to see trends over time. Web logs are kept by
        our host for a short time for security.
      </p>

      <h2>Deleting your data</h2>
      <p>
        We don&apos;t know who you are, so we hold nothing tied to your name. If you think we hold
        something about you, contact us and we will look and delete it.
      </p>

      <h2>Links to other sites</h2>
      <p>
        Our articles link to other websites. Those sites have their own privacy rules. Please
        read them before you sign up for anything.
      </p>

      <h2>Children</h2>
      <p>This site is for adults who build software. We don&apos;t knowingly collect data about children.</p>

      <h2>Changes</h2>
      <p>
        If we change this page, we will update the date at the top. If we start collecting
        something new, we will say so here first.
      </p>

      <h2>Contact us</h2>
      <p>
        Reach us through{" "}
        <a href={OPERATOR.url}>buildadataadvantage.com</a>. See also our{" "}
        <Link href="/terms">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
