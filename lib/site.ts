import type { Metadata } from "next";

export const SITE_URL = "https://7aether.com";
export const SITE_NAME = "7Aether";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: opts.title,
      description: opts.description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
    },
  };
}

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    title: "Web Design & Development in Ahmedabad — 7Aether",
    description:
      "7Aether plans, designs and builds business websites and online stores you can update — a design and development studio in Ahmedabad, India.",
    intro:
      "Your website should make the next step obvious. We plan each page, design it for every screen and build a site you can update.",
    points: ["Business websites", "Online stores", "Content management"],
  },
  {
    slug: "ui-ux-product-design",
    name: "UI/UX & Product Design",
    title: "UI/UX & Product Design — 7Aether, Ahmedabad",
    description:
      "User flows, interactive prototypes and design systems from 7Aether, a design and development studio in Ahmedabad. Try a working prototype before code.",
    intro:
      "We map the steps people take, from their first visit to their everyday routine. Try a working prototype before we write code.",
    points: ["User flows", "Interactive prototypes", "Design systems"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    title: "Mobile App Development (iOS & Android) — 7Aether",
    description:
      "7Aether builds iOS and Android apps around the things people do on the move, with offline access and app store releases.",
    intro:
      "We build iOS and Android apps around the things people do on the move, from booking a slot to checking an order.",
    points: ["iOS & Android", "Offline access", "App store releases"],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    title: "Custom Software Development — 7Aether, Ahmedabad",
    description:
      "Internal tools, customer portals and API integrations built by 7Aether in Ahmedabad. Turn the spreadsheet your team depends on into a shared tool.",
    intro:
      "Show us the spreadsheet your team depends on. We can turn it into a shared tool with the right access for each person.",
    points: ["Internal tools", "Customer portals", "API integrations"],
  },
  {
    slug: "desktop-application-development",
    name: "Desktop Application Development",
    title: "Desktop Application Development — 7Aether",
    description:
      "Windows and macOS desktop software from 7Aether, with local storage and device integration for work that happens at a desk.",
    intro:
      "We build software for work that happens at a desk, even when the network drops or the files need to stay local.",
    points: ["Windows & macOS", "Local storage", "Device integration"],
  },
  {
    slug: "ai-agent-development",
    name: "AI Agent Development",
    title: "AI Agent Development — 7Aether, Ahmedabad",
    description:
      "AI agents with a specific job, knowledge search, tool connections and human approval steps — built by 7Aether in Ahmedabad, India.",
    intro:
      "Give an agent a specific job, like finding the right policy or drafting a reply. You decide where it needs human approval.",
    points: ["Knowledge search", "Tool connections", "Approval steps"],
  },
  {
    slug: "business-workflow-automation",
    name: "Business & Workflow Automation",
    title: "Business & Workflow Automation — 7Aether",
    description:
      "App integrations, scheduled tasks and notifications that keep stock, accounts and support in sync — workflow automation by 7Aether, Ahmedabad.",
    intro:
      "When an order comes in, your stock, accounts and support team can all get the update without anyone copying the details.",
    points: ["App integrations", "Scheduled tasks", "Notifications"],
  },
];

export const faqs = [
  {
    q: "Can you redesign our existing website?",
    a: "Yes. We start by finding out which pages work well and where people get stuck. We keep what works and plan redirects for any pages that move.",
  },
  {
    q: "Can we start with design only?",
    a: "Yes. We can hand your team the layouts, a clickable prototype and the design files they need to build it.",
  },
  {
    q: "How much will it cost?",
    a: "That depends on the number of screens, the tools we need to connect and the content you already have. We agree on the scope and fee with you before we start.",
  },
  {
    q: "How long does a build take?",
    a: "A small site takes less time than an app with payments and user accounts. Once we know what you need, we’ll outline the milestones and agree on a launch date.",
  },
  {
    q: "Who owns the code and designs?",
    a: "We agree on ownership and licences in the proposal. At handover, we walk you through the files, accounts and tools your team will use.",
  },
  {
    q: "Can you help after launch?",
    a: "Yes. We can plan ongoing updates, fixes and new features with you, or hand maintenance over to your team.",
  },
];

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/mark.svg`,
  email: "hello@7aether.com",
  description:
    "7Aether is a design and development studio in Ahmedabad, India. We build websites, apps, software and AI tools.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}/services/${s.slug}/` },
  })),
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
