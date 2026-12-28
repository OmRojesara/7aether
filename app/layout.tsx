import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { footerHtml, headerHtml } from "@/lib/content";
import { organizationJsonLd, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  metadataBase: new URL(SITE_URL),
  title: "Web Design & Development Studio — 7aether",
  description:
    "7aether is a design and development studio in Ahmedabad, India. We build websites, apps, software and AI tools.",
  icons: { icon: [{ url: "/mark.svg?v=lime", type: "image/svg+xml" }] },
};

export const viewport: Viewport = { themeColor: "#efefef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <div dangerouslySetInnerHTML={{ __html: headerHtml }} />
        {children}
        <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
        <Script src="/motion.js" strategy="afterInteractive" />
        <Script src="/extra.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
