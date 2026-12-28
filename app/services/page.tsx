import styles from "./services.module.css";
import type { Metadata } from "next";
import Cta from "@/components/Cta";
import { pageMetadata, services } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Services — Web, Apps, Software & AI | 7aether, Ahmedabad",
  description:
    "Seven ways 7aether can help: web design & development, UI/UX, mobile apps, custom software, desktop apps, AI agents and workflow automation.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <main id="main">
      <div className="sub grid">
        <div>
          <p className="note">Services</p>
          <h1>Seven ways we can help.</h1>
          <p>
            7aether is a design and development studio in Ahmedabad. We build websites, apps and
            custom software — one team, from first sketch to launch.
          </p>
          <Cta href="/contact/" label="Start a project" />
        </div>
        <nav className={`svc-list ${styles.directory}`} aria-label="Services">
          {services.map((s) => (
            <a key={s.slug} href={`/services/${s.slug}/`}>
              <strong>{s.name}</strong>
              <span>{s.points.join(" · ")}</span>
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}
