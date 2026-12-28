import type { Metadata } from "next";

export const SITE_URL = "https://7aether.com";
export const SITE_NAME = "7aether";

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
  exampleTitle: string;
  example: string;
  process: string;
  question: string;
  answer: string;
};

export const services: Service[] = [
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    title: "Web Design & Development in Ahmedabad — 7aether",
    description:
      "7aether plans, designs and builds business websites and online stores you can update — a design and development studio in Ahmedabad, India.",
    intro:
      "Your website should make the next step obvious. We plan each page, design it for every screen and build a site you can update.",
    points: ["Business websites", "Online stores", "Content management"],
    exampleTitle: "What happens after a visitor finds you?",
    example: "A buyer comparing suppliers needs specifications, delivery options and a clear way to request a quote. For a manufacturer, we’d put those details on the product page and carry the product code into the enquiry form.",
    process: "We map your existing URLs, sketch the buying journey and build reusable page templates. Before launch, we test forms on mobile and check that old links reach the right pages.",
    question: "Can our team update the site?",
    answer: "Yes. We can set up editable fields for prices, photos and specifications so your team can publish a change without editing the layout.",
  },
  {
    slug: "ui-ux-product-design",
    name: "UI/UX & Product Design",
    title: "UI/UX & Product Design — 7aether, Ahmedabad",
    description:
      "User flows, interactive prototypes and design systems from 7aether, a design and development studio in Ahmedabad. Try a working prototype before code.",
    intro:
      "We map the steps people take, from their first visit to their everyday routine. Try a working prototype before we write code.",
    points: ["User flows", "Interactive prototypes", "Design systems"],
    exampleTitle: "Where do people abandon the task?",
    example: "Imagine a booking form that asks for payment details before showing available dates. A prototype lets you try a different order and see whether customers can pick a slot without help.",
    process: "We trace one task from entry to confirmation, then design the screens people encounter along the way. The handoff covers mobile layouts, component states and recovery from errors.",
    question: "Can you work with our existing design system?",
    answer: "Yes. Send us the component library and a flow that needs attention. We’ll identify which components fit and document any missing states for your developers.",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    title: "Mobile App Development (iOS & Android) — 7aether",
    description:
      "7aether builds iOS and Android apps around the things people do on the move, with offline access and app store releases.",
    intro:
      "We build iOS and Android apps around the things people do on the move, from booking a slot to checking an order.",
    points: ["iOS & Android", "Offline access", "App store releases"],
    exampleTitle: "What happens when the signal drops?",
    example: "A technician finishing a site visit may lose reception halfway through a report. The app can save photos and notes on the phone, show which items are pending and sync them when the connection returns.",
    process: "We prototype the core task on a phone, connect it to your API and test interruptions, permissions and retries on iOS and Android. Release planning covers store listings and review requirements.",
    question: "Do we need a mobile app or a responsive website?",
    answer: "A website may be enough for occasional bookings. An app is worth exploring when people return frequently, need offline access or depend on device features such as scanning.",
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    title: "Custom Software Development — 7aether, Ahmedabad",
    description:
      "Internal tools, customer portals and API integrations built by 7aether in Ahmedabad. Turn the spreadsheet your team depends on into a shared tool.",
    intro:
      "Show us the spreadsheet your team depends on. We can turn it into a shared tool with the right access for each person.",
    points: ["Internal tools", "Customer portals", "API integrations"],
    exampleTitle: "Who can approve a change?",
    example: "Consider a distributor tracking discounts in a spreadsheet. A sales rep can submit a quote, a manager can approve an exception and accounts can see which price the customer accepted.",
    process: "We map roles and approval rules, import a sample of your data and compare the results with your current records. Then we connect the workflow to the tools your team already uses.",
    question: "Can we move off spreadsheets gradually?",
    answer: "Yes. Start with one workflow and agree which system owns each field. Compare totals and exceptions before moving the next team over.",
  },
  {
    slug: "desktop-application-development",
    name: "Desktop Application Development",
    title: "Desktop Application Development — 7aether",
    description:
      "Windows and macOS desktop software from 7aether, with local storage and device integration for work that happens at a desk.",
    intro:
      "We build software for work that happens at a desk, even when the network drops or the files need to stay local.",
    points: ["Windows & macOS", "Local storage", "Device integration"],
    exampleTitle: "Does the work need to stay on the machine?",
    example: "A packing desk might need to read a barcode, find an order and print a label even during a network outage. A desktop app can keep the queue local and reconcile completed jobs later.",
    process: "We check the operating systems, peripherals and file formats on your desks. A small pilot tests device compatibility, local storage and how updates will reach each workstation.",
    question: "Will the same app work on Windows and macOS?",
    answer: "It depends on the devices and drivers you use. We check vendor support on both platforms before deciding which parts of the application can be shared.",
  },
  {
    slug: "ai-agent-development",
    name: "AI Agent Development",
    title: "AI Agent Development — 7aether, Ahmedabad",
    description:
      "AI agents with a specific job, knowledge search, tool connections and human approval steps — built by 7aether in Ahmedabad, India.",
    intro:
      "Give an agent a specific job, like finding the right policy or drafting a reply. You decide where it needs human approval.",
    points: ["Knowledge search", "Tool connections", "Approval steps"],
    exampleTitle: "When should the agent ask for help?",
    example: "A support agent can find a returns policy and draft a reply with a link to the relevant clause. If two documents disagree, it should flag the conflict for a person to resolve.",
    process: "We select approved sources, define what the agent can read and test it against sample questions. We review incorrect answers and missing citations before connecting actions such as updating a ticket.",
    question: "Can we start without giving the agent permission to send messages?",
    answer: "Yes. Start in draft mode with read-only access to selected documents. Your team reviews each reply and decides whether to send it.",
  },
  {
    slug: "business-workflow-automation",
    name: "Business & Workflow Automation",
    title: "Business & Workflow Automation — 7aether",
    description:
      "App integrations, scheduled tasks and notifications that keep stock, accounts and support in sync — workflow automation by 7aether, Ahmedabad.",
    intro:
      "When an order comes in, your stock, accounts and support team can all get the update without anyone copying the details.",
    points: ["App integrations", "Scheduled tasks", "Notifications"],
    exampleTitle: "What if the same order arrives twice?",
    example: "An online store can send the same order event again after a timeout. An automation can check the order ID before creating an invoice and flag a mismatch for accounts to review.",
    process: "We map the trigger, match fields across systems and define retry rules. We test delayed events and partial failures, then give your team a way to see which steps completed.",
    question: "Can we automate a process that still needs approval?",
    answer: "Yes. The workflow can prepare a payment request, pause for a manager and record the decision before notifying accounts.",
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
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  alternateName: "7Aether",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/mark.svg`,
  email: "hello@7aether.com",
  description:
    "7aether is a design and development studio in Ahmedabad, India. We build websites, apps, software and AI tools.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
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
