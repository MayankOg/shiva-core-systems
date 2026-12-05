import { Link } from "react-router";
import { Legal, PageHero } from "../components/Bits";
import { SITE } from "../site";

export default function DataDeletion() {
  return (
    <>
      <PageHero title="Data Deletion Instructions" lead={`Effective date: ${SITE.effectiveDate}`} />
      <Legal>
        <p>
          You can ask {SITE.name} to delete the personal data we hold about you, including data collected through
          WhatsApp conversations, at any time. There are two ways to do it.
        </p>

        <h2>Option 1: Email us</h2>
        <p>
          Send an email to <a href={SITE.emailHref}>{SITE.email}</a> with the subject &ldquo;Data deletion
          request&rdquo;. Please include the phone number (with country code) you used on WhatsApp, and your name,
          so we can find your records.
        </p>

        <h2>Option 2: Message DELETE on WhatsApp</h2>
        <p>
          Send the message <strong>DELETE</strong> in your existing WhatsApp conversation with the business. We will
          treat it as a request to delete the data linked to that phone number.
        </p>

        <h2>What happens next</h2>
        <ul>
          <li>We may ask you to confirm your identity so that we do not delete the wrong person&rsquo;s data.</li>
          <li><strong>We process deletion requests within 30 days</strong> and confirm by email or WhatsApp once complete.</li>
          <li>We delete or irreversibly anonymise your name, phone number, message contents and booking details from our systems.</li>
          <li>We may keep limited records where the law requires it (for example tax or accounting records), and only for the required period.</li>
          <li>Copies held by Meta on the WhatsApp platform, or by the business you contacted in its own systems, are governed by their own policies. You can also delete messages on your own device.</li>
        </ul>

        <h2>Questions</h2>
        <p>
          See our <Link to="/privacy-policy">Privacy Policy</Link>, or contact us:
        </p>
        <address className="plain">
          <p><strong>{SITE.name}</strong></p>
          <p>{SITE.address}</p>
          <p>Email: <a href={SITE.emailHref}>{SITE.email}</a></p>
          <p>Phone: <a href={SITE.phoneHref}>{SITE.phone}</a></p>
        </address>
      </Legal>
    </>
  );
}
