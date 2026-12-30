import type { Metadata } from "next";
import { JsonLd, crumbs } from "@/components/blocks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | St. Fort's Funeral Home & Cremation",
  description: "What St. Fort's Funeral Home & Cremation collects when you call, message or fill out a form, how we use it, who sees it, and how to have it corrected or deleted.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <article>
        <header className="page-hero" style={{ paddingBottom: 32 }}>
          <div className="wrap" style={{ display: "grid", gap: 24, maxWidth: 980 }}>
            <p className="eyebrow">Privacy policy</p>
            <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 72px)" }}>Your family&rsquo;s privacy</h1>
            <p className="muted">Last updated December 29, 2026</p>
          </div>
        </header>
        <div className="section" style={{ paddingTop: 32 }}>
          <div className="wrap" style={{ maxWidth: 980 }}><div className="article">
            <p>
              Families reach us at a hard time. This page explains what {SITE.name} (&ldquo;St. Fort&rsquo;s,&rdquo; &ldquo;we&rdquo;)
              collects through this website, our phone lines, our messages and our ads, and what we do with it.
            </p>

            <h2>What you give us</h2>
            <ul>
              <li>Your name and phone number, and your email if you choose to share it.</li>
              <li>How and when you&rsquo;d like to be reached, and your preferred language if we ask.</li>
              <li>What you need help with, such as whether a loved one has passed or you are planning ahead, who you are planning for, and whether you prefer burial or cremation.</li>
              <li>Anything else you tell us by phone, form, website chat, WhatsApp, or when you book a consultation.</li>
              <li>The details you submit on a Facebook or Instagram form that names St. Fort&rsquo;s.</li>
            </ul>
            <p>Please don&rsquo;t send medical, bank or card details through our forms or chat.</p>

            <h2>Phone calls</h2>
            <p>
              Some numbers in our ads and on this website are tracking lines. They show us which ad or page led to a call, and the
              caller&rsquo;s number, date and length of the call. Calls to these lines may be answered by our staff or by a partner working
              for us, and may be recorded so we can follow up and improve how we serve families. If you don&rsquo;t want to be recorded,
              tell us at the start of the call or visit us in person.
            </p>

            <h2>What we collect automatically</h2>
            <p>
              This website uses cookies and similar tools from Google (Analytics and Ads) and Meta (the Meta Pixel). They collect
              information such as your device, browser, IP address, general location, the pages you visit, the ad you came from, and
              whether you tapped to call, message us or send a form. Our maps and booking calendar are provided by outside
              companies, which may collect similar information.
            </p>

            <h2>How we use it</h2>
            <ul>
              <li>To call, text, message or email you back about your request.</li>
              <li>To arrange consultations and services, and to keep records of them.</li>
              <li>To see which pages and ads are helping families find us.</li>
              <li>To show our ads to people who may need us, including people who have contacted us and people with similar interests.</li>
              <li>To protect our website and meet our legal obligations.</li>
            </ul>

            <h2>Who sees it</h2>
            <p>We don&rsquo;t sell your information for money. We share it only with:</p>
            <ul>
              <li>Our own staff and St. Fort&rsquo;s locations involved in helping you.</li>
              <li>Companies that work for us, such as our marketing agency and our website, phone, scheduling and customer-record providers.</li>
              <li>Google and Meta, which receive the website and ad activity described above. We may also share contact details with them to measure our ads or reach a similar audience.</li>
              <li>Others needed to carry out a service you have asked for, such as a cemetery, crematory or government office.</li>
              <li>Authorities, when the law requires it.</li>
            </ul>

            <h2>Text messages</h2>
            <p>
              If you agree to receive texts, we may text you about your request. Message frequency varies. Message and data rates may
              apply. Reply STOP at any time to end texts, or HELP for help. See our <a className="link" href="/terms">terms</a>. We don&rsquo;t share your mobile number or your consent to receive texts with other companies for their own marketing.
            </p>

            <h2>Your choices</h2>
            <ul>
              <li>Ask us what we have about you, or ask us to correct or delete it. We may need to keep some records where the law requires it.</li>
              <li>Ask us to stop contacting you.</li>
              <li>Block or clear cookies in your browser settings.</li>
              <li>
                Manage the ads you see in <a className="link" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google&rsquo;s My Ad Center</a>{" "}
                or in <a className="link" href="https://accountscenter.facebook.com/ad_preferences" target="_blank" rel="noopener noreferrer">Meta&rsquo;s ad preferences</a>.
              </li>
            </ul>

            <h2>How long we keep it</h2>
            <p>
              We keep your information for as long as we need it to help you, keep proper records and meet our legal obligations. We take
              reasonable steps to protect it, though no website or phone system is completely secure.
            </p>

            <h2>Children</h2>
            <p>This website is for adults. We don&rsquo;t knowingly collect information from children under 13.</p>

            <h2>Changes to this policy</h2>
            <p>If we change this policy, we&rsquo;ll post the new version here and update the date at the top.</p>

            <h2>Contact us</h2>
            <p>
              For any privacy question or request, call <a className="link" href={SITE.mainLineHref}>{SITE.mainLine}</a> or write to {SITE.name},{" "}
              {SITE.address.full}.
            </p>
          </div></div>
        </div>
      </article>
      <JsonLd data={crumbs([{ name: "Home", path: "/" }, { name: "Privacy policy", path: "/privacy" }])} />
    </>
  );
}
