import "./press.css";
import type { Metadata } from "next";
import { homeHtml } from "@/lib/content";
import { faqJsonLd, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Web Design & Software Development in Ahmedabad — 7aether",
  description:
    "Work with 7aether in Ahmedabad, India for web design, mobile apps, custom software and AI automation. Explore our seven services and start a project.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
    </div>
  );
}
