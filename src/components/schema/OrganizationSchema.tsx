export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TradeGo Fasteners",
    "alternateName": "TradeGo",
    "url": "https://tradego-fasteners.com",
    "logo": "https://tradego-fasteners.com/logo.png",
    "description": "TradeGo Fasteners is a professional fastener manufacturer and supplier specializing in drywall screws, fiberboard screws, self-drilling screws, bolts, and nuts. Quality products, competitive prices, global delivery.",
    "foundingDate": "2020",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "CN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "sales",
      "availableLanguage": ["English", "Chinese"]
    },
    "sameAs": [],
    "knowsAbout": [
      "Fasteners",
      "Screws",
      "Bolts",
      "Nuts",
      "Hardware",
      "Construction Materials",
      "Drywall Screws",
      "Fiberboard Screws",
      "Self-Drilling Screws"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
