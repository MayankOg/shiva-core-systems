import { Link } from "react-router";
import { Legal, PageHero } from "../components/Bits";
import { SITE } from "../site";

export default function Terms() {
  return (
    <>
      <PageHero title="Terms of Service" lead={`Effective date: ${SITE.effectiveDate}`} />
      <Legal>
        <p>
          These Terms govern your use of {SITE.url} and the services provided by {SITE.name} (&ldquo;SNC&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;), a proprietorship (proprietor: {SITE.proprietor}), GSTIN {SITE.gstin}.
          By using the website or our services you agree to these Terms.
        </p>

        <h2>1. Our services</h2>
        <p>
          We provide WhatsApp Business API solutions and chatbots, WhatsApp automation for hospitality, OTA listing
          optimisation, SEO and AI-search optimisation, and web development. The scope, deliverables, timelines and
          fees of each project are agreed with the client in writing (email is sufficient) before work starts.
        </p>

        <h2>2. Third-party platforms</h2>
        <p>
          Our messaging solutions depend on third-party platforms, including the WhatsApp Business Platform provided
          by Meta. Use of those platforms is subject to their own terms and policies, including the WhatsApp Business
          Terms of Service and the WhatsApp Business Messaging Policy. We do not control these platforms and are not
          responsible for changes, interruptions or decisions made by them, including account or number restrictions.
        </p>

        <h2>3. Client responsibilities</h2>
        <ul>
          <li>Provide accurate information and the access needed to deliver the service.</li>
          <li>Message only people who have contacted your business or have given valid opt-in, and honour opt-out requests promptly.</li>
          <li>Use the services lawfully and in line with Meta&rsquo;s policies. No spam, deceptive, unlawful or prohibited content.</li>
          <li>Keep your account credentials secure and tell us promptly of any suspected misuse.</li>
        </ul>

        <h2>4. Fees and payment</h2>
        <p>
          Fees are as agreed in writing. Third-party charges (for example WhatsApp conversation or message charges,
          hosting, domains and OTA commissions) are separate unless stated otherwise. Taxes, including GST, apply as
          required by law.
        </p>

        <h2>5. Intellectual property</h2>
        <p>
          Content, design and code on this website belong to us or our licensors. Unless agreed otherwise in writing,
          deliverables created specifically for a client become the client&rsquo;s property after full payment, except
          for our pre-existing tools, libraries and know-how.
        </p>

        <h2>6. Privacy</h2>
        <p>Our handling of personal data is described in our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/data-deletion">Data Deletion Instructions</Link>.</p>

        <h2>7. No guarantees</h2>
        <p>
          We work carefully but cannot guarantee particular results, such as search rankings, traffic, bookings,
          message delivery rates or approval of WhatsApp message templates or accounts by Meta.
        </p>

        <h2>8. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, we are not liable for indirect or consequential loss, loss of profit
          or data, or loss caused by third-party platforms. Our total liability for any claim relating to a service is
          limited to the fees paid to us for that service in the three months before the claim.
        </p>

        <h2>9. Termination</h2>
        <p>Either party may end a service engagement with written notice. Fees for work already completed remain payable.</p>

        <h2>10. Governing law</h2>
        <p>These Terms are governed by the laws of India. Courts at Hathras, Uttar Pradesh, have jurisdiction over any dispute, subject to applicable law.</p>

        <h2>11. Changes</h2>
        <p>We may update these Terms. The effective date above shows when they were last changed. Continued use after a change means you accept it.</p>

        <h2>12. Contact</h2>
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
