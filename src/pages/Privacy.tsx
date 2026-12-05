import { Link } from "react-router";
import { Legal, PageHero } from "../components/Bits";
import { SITE } from "../site";

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" lead={`Effective date: ${SITE.effectiveDate}`} />
      <Legal>
        <p>
          This Privacy Policy explains how {SITE.name} (&ldquo;SNC&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;),
          a proprietorship (proprietor: {SITE.proprietor}), collects, uses, stores and protects personal data
          when you visit {SITE.url}, contact us, or exchange messages with us or with a business that uses
          our messaging solutions on WhatsApp.
        </p>

        <h2>1. Who is responsible</h2>
        <p>
          For our own website and enquiries, we are the data controller. When we build and operate a WhatsApp
          chatbot for a business client (for example a hotel or homestay), that client decides why your data is
          collected and we process it on the client&rsquo;s behalf. Our contact details are in section 12.
        </p>

        <h2>2. Data we process</h2>
        <ul>
          <li><strong>Contact and identity data:</strong> your name and phone number (including your WhatsApp number and WhatsApp profile name).</li>
          <li><strong>Message contents:</strong> the messages, button selections and media you send in a WhatsApp conversation, and the replies sent to you.</li>
          <li><strong>Booking and enquiry details:</strong> for example dates of stay, number of guests, room preferences, and other details you choose to share.</li>
          <li><strong>Technical data:</strong> message timestamps and delivery status, and basic website logs such as IP address, browser type and pages visited.</li>
          <li><strong>Enquiry data:</strong> anything you send by email or phone, such as your email address and the content of your message.</li>
        </ul>
        <p>We do not intentionally collect payment card details, government ID numbers or other sensitive personal data through WhatsApp, and ask that you do not send them.</p>

        <h2>3. Why we use your data</h2>
        <ul>
          <li>To respond to your messages and enquiries, including answering questions and passing booking enquiries to the relevant business.</li>
          <li>To provide, operate, secure and improve our messaging solutions and website.</li>
          <li>To send you service messages related to your enquiry or booking, such as confirmations, reminders and updates.</li>
          <li>To comply with legal obligations and to prevent misuse or fraud.</li>
        </ul>
        <p>
          We message you on WhatsApp only if you have contacted the business first or have opted in to receive
          messages. You can opt out at any time by telling us in the chat that you do not want further messages, or by contacting us.
        </p>

        <h2>4. WhatsApp and Meta</h2>
        <p>
          Our messaging solutions use the WhatsApp Business Platform (Cloud API) provided by Meta Platforms, Inc.
          and its affiliates (&ldquo;Meta&rdquo;). Messages sent to or from a business through this platform
          are transmitted and processed by Meta as the platform provider and, for the infrastructure that
          delivers and stores messages, as a processor or service provider. Meta also processes certain data
          for its own purposes under its own terms and privacy policy. See the{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noopener noreferrer">WhatsApp Privacy Policy</a>{" "}
          and the <a href="https://www.facebook.com/privacy/policy/" rel="noopener noreferrer">Meta Privacy Policy</a>.
        </p>

        <h2>5. Who else receives data</h2>
        <p>
          We share personal data only with: the business you are communicating with; Meta (as described above);
          hosting and infrastructure providers that run our systems under confidentiality and security obligations;
          and authorities where required by law. <strong>We do not sell your personal data</strong> and do not
          share it with third parties for their own marketing.
        </p>

        <h2>6. Retention</h2>
        <p>
          We keep conversation data only as long as needed for the purposes above. Unless a longer period is
          required by law or you ask us to delete it sooner, WhatsApp conversation data is deleted or anonymised
          within 12 months after the last interaction. Website and email enquiry data is kept for up to 24 months.
          Records we must keep for tax or legal reasons are kept for the legally required period.
        </p>

        <h2>7. Security</h2>
        <p>
          We use reasonable technical and organisational measures, including encrypted connections (HTTPS),
          restricted access to systems, and secure storage of credentials. No method of transmission or storage
          is completely secure, so we cannot guarantee absolute security.
        </p>

        <h2>8. Your rights</h2>
        <p>Subject to applicable law, you may ask us to:</p>
        <ul>
          <li>tell you what personal data we hold about you and give you a copy;</li>
          <li>correct inaccurate or incomplete data;</li>
          <li>delete your data (see <Link to="/data-deletion">Data Deletion Instructions</Link>);</li>
          <li>stop messaging you, or withdraw consent you have given; and</li>
          <li>raise a complaint with us about how your data is handled.</li>
        </ul>

        <h2>9. Cookies</h2>
        <p>This website does not use advertising or tracking cookies. Our hosting provider may keep standard server logs for security and performance.</p>

        <h2>10. Children</h2>
        <p>Our services are intended for businesses and adults. We do not knowingly collect personal data from children.</p>

        <h2>11. Changes to this policy</h2>
        <p>We may update this policy from time to time. The effective date above shows when it was last changed.</p>

        <h2>12. Contact us</h2>
        <address className="plain">
          <p><strong>{SITE.name}</strong></p>
          <p>{SITE.address}</p>
          <p>GSTIN: {SITE.gstin}</p>
          <p>Email: <a href={SITE.emailHref}>{SITE.email}</a></p>
          <p>Phone: <a href={SITE.phoneHref}>{SITE.phone}</a></p>
        </address>
      </Legal>
    </>
  );
}
