import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { shareMetadata } from "@/lib/metadata";
import { OPERATOR } from "@/lib/site";

const TITLE = "Terms of use";
const DESCRIPTION =
  "The rules for using VibeReference, in plain words. Free to read, for information only, and run by Data Advantage LLC.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...shareMetadata({ title: `${TITLE} | VibeReference`, description: DESCRIPTION, path: "/terms" }),
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="December 29, 2026">
      <h2>Who runs this site</h2>
      <p>
        VibeReference is run by {OPERATOR.name} (we, us). By using the site, you agree to these
        terms. If you don&apos;t agree, please don&apos;t use the site.
      </p>

      <h2>What the site is</h2>
      <p>
        VibeReference is a free reference about AI coding tools and the services you need to
        build software. You can read it without an account.
      </p>

      <h2>It is information, not advice</h2>
      <p>
        We work to keep articles correct, but tools and prices change fast. An article can be out
        of date or wrong. Check the tool&apos;s own website before you buy or build on it. You
        decide what to use, and the choice is yours.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to other websites and tools. We don&apos;t run them and we are not responsible for
        what they do. Their own terms apply when you use them.
      </p>

      <h2>Using our content</h2>
      <p>
        The site&apos;s code and articles are published on GitHub under the MIT license. You can
        reuse them if you keep the copyright notice, as that license asks. Linking to any page is
        always fine.
      </p>

      <h2>Be fair</h2>
      <p>
        Don&apos;t try to break the site, overload it, or use it to harm others.
      </p>

      <h2>No promises</h2>
      <p>
        We give you the site as it is. We can&apos;t promise it will always be up, fast or free of
        mistakes. As far as the law allows, we are not responsible for any loss that comes from
        using the site or relying on what it says.
      </p>

      <h2>Changes</h2>
      <p>
        We may change the site or these terms. When we change the terms, we will update the date
        at the top.
      </p>

      <h2>Contact us</h2>
      <p>
        Reach us through{" "}
        <a href={OPERATOR.url}>buildadataadvantage.com</a>. See also our{" "}
        <Link href="/policy">privacy policy</Link>.
      </p>
    </LegalPage>
  );
}
