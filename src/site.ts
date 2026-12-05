// Single source of truth for business details. These must match the GST certificate exactly.
export const SITE = {
  name: "Shiva NCR Consultant and Developers",
  shortName: "SNC",
  url: "https://www.shivancrconsultants.com",
  proprietor: "Umesh Sharma",
  constitution: "Proprietorship",
  gstin: "09AOSPS0599E1Z8",
  address: "Mathura Road, Opposite Bijalighar, Hathras Dehat, Hathras, Uttar Pradesh 204101, India",
  street: "Mathura Road, Opposite Bijalighar, Hathras Dehat",
  city: "Hathras",
  region: "Uttar Pradesh",
  postalCode: "204101",
  country: "India",
  phone: "+91 8448712108",
  phoneHref: "tel:+918448712108",
  email: "info@shivancrconsultants.com",
  emailHref: "mailto:info@shivancrconsultants.com",
  effectiveDate: "5 December 2026",
} as const;

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  nav?: string;
}

export const ROUTES: RouteMeta[] = [
  {
    path: "/",
    nav: "Home",
    title: `${SITE.name} (SNC) | WhatsApp Business API & Technology Solutions`,
    description:
      "SNC is a technology solutions provider building WhatsApp Business API chatbots, hospitality messaging automation, OTA listing optimisation, SEO and AI-search optimisation, and websites.",
  },
  {
    path: "/about",
    nav: "About",
    title: `About | ${SITE.name}`,
    description: `About ${SITE.name} (SNC), a proprietorship technology solutions provider based in Hathras, Uttar Pradesh, India. Business and GST details.`,
  },
  {
    path: "/services",
    nav: "Services",
    title: `Services | ${SITE.name}`,
    description:
      "WhatsApp Business API solutions and chatbots, WhatsApp automation for hospitality, OTA listing optimisation, SEO and AI-search (GEO/AEO) optimisation, and web development.",
  },
  {
    path: "/contact",
    nav: "Contact",
    title: `Contact | ${SITE.name}`,
    description: `Contact ${SITE.name}: ${SITE.email}, ${SITE.phone}, Mathura Road, Opposite Bijalighar, Hathras Dehat, Hathras, Uttar Pradesh 204101, India.`,
  },
  {
    path: "/privacy-policy",
    title: `Privacy Policy | ${SITE.name}`,
    description: `How ${SITE.name} collects, uses, stores and protects personal data, including data processed through WhatsApp messaging.`,
  },
  {
    path: "/terms",
    title: `Terms of Service | ${SITE.name}`,
    description: `Terms governing the use of the ${SITE.name} website and services.`,
  },
  {
    path: "/data-deletion",
    title: `Data Deletion Instructions | ${SITE.name}`,
    description: `How to ask ${SITE.name} to delete your personal data, by email or by sending DELETE on WhatsApp. Requests are processed within 30 days.`,
  },
];

export const NOT_FOUND_META: RouteMeta = {
  path: "/404",
  title: `Page not found | ${SITE.name}`,
  description: "The page you are looking for could not be found.",
};
