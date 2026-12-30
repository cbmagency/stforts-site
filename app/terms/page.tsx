import type { Metadata } from "next";
import { JsonLd, crumbs } from "@/components/blocks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | St. Fort's Funeral Home & Cremation",
  description: "The terms for using the St. Fort's Funeral Home & Cremation website and receiving text messages from us, including how to stop them.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <article>
        <header className="page-hero" style={{ paddingBottom: 32 }}>
          <div className="wrap" style={{ display: "grid", gap: 24, maxWidth: 980 }}>
            <p className="eyebrow">Terms &amp; conditions</p>
            <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 72px)" }}>Terms, in plain words</h1>
            <p className="muted">Last updated December 29, 2026</p>
          </div>
        </header>
        <div className="section" style={{ paddingTop: 32 }}>
          <div className="wrap" style={{ maxWidth: 980 }}><div className="article">
            <p>
              These terms cover this website and the text messages sent by {SITE.name} (&ldquo;St. Fort&rsquo;s,&rdquo; &ldquo;we&rdquo;).
              By using the website, you agree to them.
            </p>

            <h2>Text messages</h2>
            <p>
              If you agree to receive texts, {SITE.name} may text you about your request. That includes confirming we received it,
              replying if we missed your call, answering your questions, and following up about services or a consultation.
            </p>
            <ul>
              <li><strong>Your choice.</strong> Agreeing to texts is optional and is not a condition of any purchase.</li>
              <li><strong>How often.</strong> Message frequency varies with your request.</li>
              <li><strong>Cost.</strong> Message and data rates may apply, depending on your phone plan.</li>
              <li><strong>To stop.</strong> Reply STOP at any time. We&rsquo;ll send one message to confirm, then no more.</li>
              <li><strong>For help.</strong> Reply HELP, or call <a className="link" href={SITE.mainLineHref}>{SITE.mainLine}</a>.</li>
              <li><strong>Delivery.</strong> Mobile carriers are not liable for delayed or undelivered messages.</li>
            </ul>
            <p>
              We don&rsquo;t share your mobile number or your consent to receive texts with other companies for their own marketing.
              Our <a className="link" href="/privacy">privacy policy</a> explains how we handle your information.
            </p>
            <p>If someone has just passed, please call us instead of texting: <a className="link" href={SITE.helpPhoneHref}>{SITE.helpPhone}</a>.</p>

            <h2>Prices and services</h2>
            <p>
              Prices on this website are starting prices and may change. Sending a form, chatting with us or booking a consultation
              does not create a contract for services. We review every cost with you in writing before you decide.
            </p>

            <h2>Information on this website</h2>
            <p>
              Our articles and chat are general information. They are not legal, medical or financial advice. If there is an unexpected
              death or an emergency, call 911 first.
            </p>

            <h2>Outside links</h2>
            <p>Some links lead to websites we don&rsquo;t run, such as Google, Facebook or WhatsApp. Their own terms apply there.</p>

            <h2>Changes to these terms</h2>
            <p>If we change these terms, we&rsquo;ll post the new version here and update the date at the top.</p>

            <h2>Contact us</h2>
            <p>
              Call <a className="link" href={SITE.mainLineHref}>{SITE.mainLine}</a> or write to {SITE.name}, {SITE.address.full}.
            </p>
          </div></div>
        </div>
      </article>
      <JsonLd data={crumbs([{ name: "Home", path: "/" }, { name: "Terms & conditions", path: "/terms" }])} />
    </>
  );
}
