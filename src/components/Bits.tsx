import type { ReactNode } from "react";
import { Link } from "react-router";

export function PageHero({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function Section({ title, intro, children, alt }: { title?: string; intro?: string; children: ReactNode; alt?: boolean }) {
  return (
    <section className={`section${alt ? " alt" : ""}`}>
      <div className="container">
        {title && <h2>{title}</h2>}
        {intro && <p className="section-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-row">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn btn-light" to="/contact">Contact us</Link>
      </div>
    </section>
  );
}

export function Legal({ children }: { children: ReactNode }) {
  return (
    <section className="section">
      <div className="container legal">{children}</div>
    </section>
  );
}
