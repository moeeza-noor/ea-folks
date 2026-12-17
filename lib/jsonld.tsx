import { site } from "./site";
import { services } from "@/data/services";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/assets/logo.png`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      foundingDate: site.founded,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", url: `${site.url}/contact`, availableLanguage: ["English", "Urdu"] },
      address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.countryCode },
      areaServed: ["PK", "Asia-Pacific"],
      knowsAbout: [
        "Enterprise Architecture",
        "TOGAF",
        "Business Architecture",
        "Application Portfolio Rationalization",
        "Technology Architecture",
        "Security Architecture",
        "Architecture Governance",
        "IT Transformation",
      ],
      founder: { "@id": `${site.url}/#founder` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Enterprise Architecture Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.lead, url: `${site.url}/services#${s.id}` },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#founder`,
      name: site.founder.name,
      jobTitle: site.founder.title,
      worksFor: { "@id": `${site.url}/#organization` },
      sameAs: [site.founder.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};
