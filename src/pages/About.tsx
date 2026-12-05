import { CtaBand, PageHero, Section } from "../components/Bits";
import { BusinessDetails } from "../components/Layout";
import { SITE } from "../site";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={`About ${SITE.name}`}
        lead="A technology solutions provider helping businesses talk to customers, get found online and run smoother."
      />
      <Section title="Who we are">
        <div className="prose">
          <p>
            {SITE.name} (SNC) is a {SITE.constitution.toLowerCase()} based in {SITE.city}, {SITE.region}, India.
            The proprietor is {SITE.proprietor}. We provide technology solutions to small and mid-sized
            businesses, with a particular focus on WhatsApp-based customer communication for the
            hospitality industry.
          </p>
          <p>
            We build chatbots and messaging workflows on the official WhatsApp Business Platform (Cloud API)
            provided by Meta, optimise online travel agency (OTA) listings, improve visibility in search
            engines and AI answer engines, and build fast, clear websites.
          </p>
          <p>
            We keep things simple: understand the problem, build the smallest solution that solves it,
            and be honest about what it can and cannot do.
          </p>
        </div>
      </Section>
      <Section alt title="Our principles">
        <div className="grid">
          <article className="card"><h3>Consent-based messaging</h3><p>Customers are messaged only after they have contacted the business or opted in, and can opt out at any time.</p></article>
          <article className="card"><h3>Privacy by default</h3><p>We collect only the data a conversation needs, protect it, and never sell it.</p></article>
          <article className="card"><h3>Plain-spoken delivery</h3><p>Clear scope, clear pricing, and straight answers, including when something is not a good fit.</p></article>
        </div>
      </Section>
      <Section title="Registered business details" intro="These details match our GST registration.">
        <BusinessDetails />
        <dl className="kv">
          <div><dt>Constitution of business</dt><dd>{SITE.constitution}</dd></div>
          <div><dt>Proprietor</dt><dd>{SITE.proprietor}</dd></div>
          <div><dt>Website</dt><dd>{SITE.url}</dd></div>
        </dl>
      </Section>
      <CtaBand title="Work with us" text="Have a project in mind? Get in touch and we will respond by email or phone." />
    </>
  );
}
