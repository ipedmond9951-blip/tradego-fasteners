interface ProductSchemaProps {
  name: string;
  description: string;
  category: string;
  material?: string[];
  image?: string;
}

export default function ProductSchema({
  name,
  description,
  category,
  material,
  image,
}: ProductSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": name,
    "description": description,
    "brand": {
      "@type": "Brand",
      "name": "TradeGo Fasteners"
    },
    "category": category,
    ...(material && { "material": material }),
    ...(image && { "image": image }),
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "TradeGo Fasteners"
      }
    },
    "manufacturer": {
      "@type": "Organization",
      "name": "TradeGo Fasteners"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
