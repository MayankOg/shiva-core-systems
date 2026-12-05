import { useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ROUTES, SITE } from "../site";

const NAV = ROUTES.filter((r) => r.nav);

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="container header-row">
          <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={`${SITE.name} home`}>
            <span className="brand-mark" aria-hidden="true">SNC</span>
            <span className="brand-text">
              <strong>Shiva NCR</strong>
              <small>Consultant and Developers</small>
            </span>
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="primary-nav" className={`nav${open ? " open" : ""}`} aria-label="Primary">
            {NAV.map((r) => (
              <NavLink key={r.path} to={r.path} end onClick={() => setOpen(false)}>
                {r.nav}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-small" onClick={() => setOpen(false)}>
              Get in touch
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" key={pathname}>{children}</main>
      <Footer />
    </>
  );
}

export function BusinessDetails() {
  return (
    <address className="details">
      <div><span>Business name</span><strong>{SITE.name}</strong></div>
      <div><span>GSTIN</span><strong>{SITE.gstin}</strong></div>
      <div><span>Address</span><strong>{SITE.address}</strong></div>
      <div><span>Phone</span><strong><a href={SITE.phoneHref}>{SITE.phone}</a></strong></div>
      <div><span>Email</span><strong><a href={SITE.emailHref}>{SITE.email}</a></strong></div>
    </address>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{SITE.name}</p>
          <p className="muted">
            Technology solutions provider (SNC): WhatsApp Business API solutions, hospitality messaging
            automation, OTA optimisation, SEO and web development.
          </p>
        </div>
        <address className="footer-contact">
          <p><strong>{SITE.name}</strong></p>
          <p>{SITE.address}</p>
          <p>GSTIN: {SITE.gstin}</p>
          <p>Phone: <a href={SITE.phoneHref}>{SITE.phone}</a></p>
          <p>Email: <a href={SITE.emailHref}>{SITE.email}</a></p>
        </address>
        <nav aria-label="Footer" className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/data-deletion">Data Deletion</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>
          &copy; 2026 {SITE.name} (proprietor: {SITE.proprietor}). All rights reserved.
        </p>
        <p className="muted small">
          WhatsApp and Meta are trademarks of their respective owners. {SITE.shortName} is an independent
          technology provider and is not affiliated with or endorsed by WhatsApp or Meta.
        </p>
      </div>
    </footer>
  );
}
