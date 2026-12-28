import type { Metadata } from "next";
import { homeHtml } from "@/lib/content";
import { faqJsonLd, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Web Design & Development Studio — 7aether",
  description:
    "7aether is a design and development studio in Ahmedabad, India. We build websites, apps, software and AI tools.",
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
