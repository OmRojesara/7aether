import type { Metadata } from "next";
import { contactHtml } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact / Start a Project — 7Aether, Ahmedabad",
  description: "Start a project with 7Aether, a design and development studio in Ahmedabad. Make a brief to download or share, or email hello@7aether.com.",
  path: "/contact/",
});

export default function Page() {
  return (
    <div className="contact">
      <div dangerouslySetInnerHTML={{ __html: contactHtml }} />
    </div>
  );
}
