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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${SITE_URL}/services/${service.slug}/`,
    provider: { "@type": "ProfessionalService", name: "7Aether", url: `${SITE_URL}/` },
    areaServed: "IN",
  };
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="sub grid">
        <div>
          <p className="note">Services</p>
          <h1>{service.name}</h1>
          <p>{service.intro}</p>
          <ul className="svc-points">
            {service.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Cta href="/contact/" label="Start a project" />
        </div>
        <div>
          <p>
            We start with a call. Show us what’s slow, confusing or missing. We agree on the first
            thing to fix, then design, build and launch together — and show your team how to run
            it.
          </p>
          <div className="svc-more">
            <p className="note">Other services</p>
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
