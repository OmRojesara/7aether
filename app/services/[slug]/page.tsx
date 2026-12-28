import styles from "../services.module.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import { pageMetadata, services, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: service.name, path: `/services/${service.slug}/` },
  ];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: SITE_URL + path,
    })),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${SITE_URL}/services/${service.slug}/`,
    provider: { "@id": `${SITE_URL}/#organization` },
    serviceType: service.name,
  };
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]) }}
      />
      <div className="sub grid">
        <div>
          <nav aria-label="Breadcrumb" className={styles.trail}>
            {trail.map(({ name, path }, i) => (
              <span key={path}>
                {i > 0 && <span aria-hidden="true"> / </span>}
                {i === trail.length - 1 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
              </span>
            ))}
          </nav>
          <h1>{service.name}</h1>
          <p>{service.intro}</p>
          <ul className="svc-points">
            {service.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Cta href="/contact/" label="Start a project" />
        </div>
        <div className={styles.guide}>
          <h2>{service.exampleTitle}</h2>
          <p>{service.example}</p>
          <h2>How we’d build it</h2>
          <p>{service.process}</p>
          <details>
            <summary>{service.question}</summary>
            <p>{service.answer}</p>
          </details>
          <div className="svc-more">
            <h2>Other services</h2>
            <ul>
              {others.map((s) => (
                <li key={s.slug}>
                  <a href={`/services/${s.slug}/`}>{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
