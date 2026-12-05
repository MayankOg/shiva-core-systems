import { Link } from "react-router";
import { CtaBand, Section } from "../components/Bits";
import { BusinessDetails } from "../components/Layout";
import { SERVICES } from "../services";
import { SITE } from "../site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Technology solutions provider</p>
            <h1>Messaging, search and web solutions for businesses that run on conversations.</h1>
            <p className="lead">
              {SITE.name} (SNC) builds WhatsApp Business API chatbots, hospitality guest-messaging
              automation, and the SEO, OTA and web foundations that bring customers to your door.
            </p>
            <div className="actions">
              <Link className="btn" to="/services">Explore services</Link>
              <Link className="btn btn-ghost" to="/contact">Contact us</Link>
            </div>
          </div>
          <div className="hero-card" aria-hidden="true">
            <div className="bubble in">Hi, do you have a room for 12&ndash;14 January?</div>
            <div className="bubble out">Yes! Here are the room types. Reply with your guest count and we will confirm.</div>
            <div className="bubble in">2 adults</div>
            <div className="bubble out">Thanks. Passing your enquiry to our team now.</div>
            <p className="hero-note">Illustration of an enquiry conversation</p>
          </div>
        </div>
      </section>

      <Section
        title="What we do"
        intro="Five focused services for businesses that depend on customer conversations."
      >
        <div className="grid">
          {SERVICES.map((s) => (
            <article className="card" key={s.id}>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <Link to="/services" className="text-link">Learn more &rarr;</Link>
            </article>
          ))}
        </div>
      </Section>

      <Section
        alt
        title="Built on the official WhatsApp Business Platform"
        intro="Our messaging solutions use the WhatsApp Business Platform (Cloud API) provided by Meta, and follow its policies."
      >
        <ul className="checks">
          <li><strong>Opt-in first.</strong> We only message people who have contacted the business or agreed to receive messages.</li>
          <li><strong>Easy opt-out.</strong> Customers can stop messages at any time, and can ask for their data to be deleted.</li>
          <li><strong>Approved templates.</strong> Business-initiated messages use message templates submitted through the platform.</li>
          <li><strong>Data handled carefully.</strong> We process only what a conversation needs and never sell personal data. See our <Link to="/privacy-policy">Privacy Policy</Link>.</li>
        </ul>
      </Section>

      <Section title="How we work">
        <ol className="steps">
          <li><h3>Discover</h3><p>We learn how your customers contact you today and what your team repeats most often.</p></li>
          <li><h3>Design</h3><p>We map the conversation or page flow and agree on scope in plain language.</p></li>
          <li><h3>Build and test</h3><p>We build, test with real devices, and review the result with you before going live.</p></li>
          <li><h3>Launch and support</h3><p>We launch, monitor, and adjust as your business changes.</p></li>
        </ol>
      </Section>

      <Section alt title="Business details">
        <BusinessDetails />
      </Section>

      <CtaBand
        title="Tell us what you would like to automate or improve"
        text="Email or call us and we will reply with a clear, no-obligation next step."
      />
    </>
  );
}
