export interface Service {
  id: string;
  title: string;
  short: string;
  detail: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    id: "whatsapp-business-api",
    title: "WhatsApp Business API solutions and chatbots",
    short: "Chatbots and messaging workflows built on the official WhatsApp Business Platform (Cloud API) by Meta.",
    detail:
      "We design, build and maintain customer messaging solutions on the official WhatsApp Business Platform (Cloud API) provided by Meta. Every solution is built around customer opt-in, clear opt-out, and Meta's messaging policies.",
    points: [
      "Inbound enquiry bots with menus, quick replies and FAQ answers",
      "Hand-off to a human team member when a conversation needs one",
      "Template-based notifications (confirmations, reminders, updates) sent only to customers who have opted in",
      "Webhook integrations with your existing systems, spreadsheets, CRMs and booking tools",
      "Setup support for the WhatsApp Business Platform account, phone number and message templates",
    ],
  },
  {
    id: "hospitality-automation",
    title: "WhatsApp automation for hospitality",
    short: "Booking enquiries, concierge and guest messaging for hotels and homestays.",
    detail:
      "Hotels and homestays already talk to guests on WhatsApp. We help structure those conversations so enquiries are answered quickly and the front desk spends less time on repetitive questions.",
    points: [
      "Booking enquiry capture: dates, guests, room type and contact details passed to your team",
      "Guest concierge: check-in details, directions, amenities, local recommendations and house rules",
      "Pre-arrival and during-stay guest messaging with approved templates",
      "Menus in English and Hindi, with a clear option to talk to a person",
      "Works with the WhatsApp Business app number through the platform's supported onboarding options",
    ],
  },
  {
    id: "ota-optimisation",
    title: "OTA listing optimisation",
    short: "Better listings on online travel platforms for hotels and stays.",
    detail:
      "We review and improve how your property appears on online travel agency (OTA) platforms so the right guests find and book it.",
    points: [
      "Listing audit: titles, descriptions, photos order, amenities and policies",
      "Content rewrite and structure to improve clarity and conversion",
      "Rate-plan, availability and channel-setup review",
      "Review-response guidance and listing-quality checklists",
      "Ongoing listing upkeep as your property changes",
    ],
  },
  {
    id: "seo-geo-aeo",
    title: "SEO and AI-search optimisation (GEO/AEO)",
    short: "Organic visibility in search engines and in AI answer engines.",
    detail:
      "We help businesses become easier to find, both in traditional search results and in AI-generated answers, by fixing technical foundations and publishing content that answers real customer questions.",
    points: [
      "Technical SEO audit: crawlability, speed, indexing, structured data",
      "On-page optimisation and content planning around customer questions",
      "Generative and answer-engine optimisation (GEO/AEO): clear entity information, FAQs and schema markup",
      "Local SEO: business profile consistency and local listings",
      "Reporting in plain language, with no guaranteed-ranking claims",
    ],
  },
  {
    id: "web-development",
    title: "Web development",
    short: "Fast, mobile-first business websites and web applications.",
    detail:
      "We build clean, fast websites and web applications that clearly present who you are and make it easy for customers to contact you.",
    points: [
      "Business websites, landing pages and booking-enquiry pages",
      "Mobile-first, accessible and quick to load",
      "Technical SEO basics built in: metadata, sitemap, structured data",
      "Privacy policy, terms and data-deletion pages for businesses using messaging platforms",
      "Deployment, domain and email-forwarding setup",
    ],
  },
];
