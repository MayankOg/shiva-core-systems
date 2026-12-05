import { Link } from "react-router";
import { PageHero, Section } from "../components/Bits";
import { SITE } from "../site";

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact us"
        lead="The quickest way to reach us is by email or phone. We usually reply within two business days."
      />
      <Section>
        <div className="grid grid-2">
          <article className="card">
            <h3>Email</h3>
            <p><a href={SITE.emailHref}>{SITE.email}</a></p>
            <h3>Phone</h3>
            <p><a href={SITE.phoneHref}>{SITE.phone}</a></p>
          </article>
          <article className="card">
            <address className="plain">
              <h3>{SITE.name}</h3>
              <p>{SITE.address}</p>
              <p>GSTIN: {SITE.gstin}</p>
              <p>Proprietor: {SITE.proprietor}</p>
            </address>
          </article>
        </div>
      </Section>
      <Section alt title="What to include in your message">
        <ul className="checks">
          <li>Your business name and what it does</li>
          <li>The service you are interested in</li>
          <li>Your website or listing links, if you have them</li>
          <li>The best way and time to reach you</li>
        </ul>
        <p className="muted">
          To ask for your personal data to be deleted, see our <Link to="/data-deletion">data deletion instructions</Link>.
        </p>
      </Section>
    </>
  );
}
