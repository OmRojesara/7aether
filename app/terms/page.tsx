import type { Metadata } from "next";
import { termsHtml } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms — 7aether",
  description: "Working together with 7aether: creating a brief does not place an order; scope, fees and timing are agreed before work starts.",
  path: "/terms/",
});

export default function Page() {
  return (
    <div className="terms">
      <div dangerouslySetInnerHTML={{ __html: termsHtml }} />
    </div>
  );
}
