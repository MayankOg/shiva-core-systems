import { CtaBand, PageHero } from "../components/Bits";
import { SERVICES } from "../services";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we offer"
        lead="WhatsApp Business API solutions, hospitality automation, OTA optimisation, SEO and AI-search optimisation, and web development."
      />
      {SERVICES.map((s, i) => (
        <section className={`section${i % 2 ? " alt" : ""}`} id={s.id} key={s.id}>
          <div className="container service-row">
            <div>
              <h2>{s.title}</h2>
              <p className="section-intro">{s.detail}</p>
            </div>
            <ul className="checks">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </section>
      ))}
      <CtaBand title="Not sure which service fits?" text="Describe your business and what you want to achieve. We will suggest a sensible starting point." />
    </>
  );
}
