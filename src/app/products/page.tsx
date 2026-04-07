import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Products | Professional Fastener Manufacturer',
  description: 'TradeGo Fasteners offers a complete range of fasteners including drywall screws, fiberboard screws, self-drilling screws, bolts, and nuts. Quality products for construction and industrial applications.',
  keywords: 'fasteners, screws, bolts, nuts, hardware, manufacturer, supplier',
};

const products = [
  {
    name: 'Drywall Screws',
    description: 'Specialized fasteners for gypsum board installation with sharp points and optimized thread design.',
    href: '/products/drywall-screws',
    features: ['Coarse & Fine Thread', 'Carbon Steel C1022', 'Various Lengths', 'OEM Available'],
  },
  {
    name: 'Fiberboard Screws',
    description: 'Designed for MDF and particleboard applications with special thread to prevent splitting.',
    href: '/products/fiberboard-screws',
    features: ['Special Thread Design', 'Excellent Holding Power', 'Multiple Coatings', 'Furniture Applications'],
  },
  {
    name: 'Self-Drilling Screws',
    description: 'Drill bit point eliminates pre-drilling, perfect for metal-to-metal applications.',
    href: '/products/self-drilling-screws',
    features: ['No Pre-Drilling', 'Fast Installation', 'Metal Applications', 'High Strength'],
  },
  {
    name: 'Bolts',
    description: 'Complete range of hex bolts, carriage bolts, and specialty bolts for various applications.',
    href: '/products/bolts',
    features: ['Hex Bolts', 'Carriage Bolts', 'Multiple Grades', 'Standard & Custom'],
  },
  {
    name: 'Nuts',
    description: 'Hex nuts, lock nuts, flange nuts and more for secure fastening solutions.',
    href: '/products/nuts',
    features: ['Hex Nuts', 'Lock Nuts', 'Various Materials', 'Standard Sizes'],
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl max-w-2xl">
            Complete range of professional fasteners for construction, manufacturing, and industrial applications.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.name} className="card overflow-hidden">
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <span className="text-gray-500">Product Image</span>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <span className="text-blue-600 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={product.href}
                    className="btn-primary inline-block w-full text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Why Choose TradeGo Fasteners?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-xl font-bold mb-2">Quality Manufacturing</h3>
              <p className="text-gray-600">
                All products manufactured to international standards with strict quality control.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Competitive Pricing</h3>
              <p className="text-gray-600">
                Direct manufacturer pricing for bulk orders and long-term partnerships.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold mb-2">Global Delivery</h3>
              <p className="text-gray-600">
                Extensive distribution network ensures timely delivery worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You Need?</h2>
          <p className="text-xl mb-8">
            We offer custom manufacturing services for your specific requirements.
          </p>
          <a href="/contact" className="btn-primary bg-white text-blue-600 inline-block">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
