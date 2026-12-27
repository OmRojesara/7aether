import type { Metadata } from "next";
import { privacyHtml } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy — 7Aether",
  description: "How 7Aether handles your data: your project brief is created in your browser, and this site uses no advertising cookies.",
  path: "/privacy/",
});

export default function Page() {
  return (
    <div className="privacy">
      <div dangerouslySetInnerHTML={{ __html: privacyHtml }} />
    </div>
  );
}
