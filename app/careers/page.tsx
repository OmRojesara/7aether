import type { Metadata } from "next";
import { careersHtml } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Careers — 7aether, Ahmedabad",
  description: "Join the 7aether studio in Ahmedabad. See current open roles in web design, development and product design.",
  path: "/careers/",
});

export default function Page() {
  return (
    <div className="careers">
      <div dangerouslySetInnerHTML={{ __html: careersHtml }} />
    </div>
  );
}
