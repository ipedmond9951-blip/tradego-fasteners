import OrganizationSchema from '@/components/schema/OrganizationSchema';

export default function Home() {
  return (
    <>
      <OrganizationSchema />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Professional Fastener Manufacturer & Supplier
            </h1>
            <p className="text-xl mb-8">
              Quality fasteners for construction, manufacturing, and industrial applications. 
              Competitive prices, global delivery, custom solutions.
            </p>
            <div className="flex gap-4">
              <a href="/contact" className="btn-primary bg-white text-blue-600">
                Request a Quote
              </a>
              <a href="/products" className="btn-secondary border-white text-white hover:bg-blue-700">
                View Products
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Why Choose TradeGo Fasteners?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-bold mb-2">Quality Assurance</h3>
              <p className="text-gray-600">
                All products meet international quality standards and certifications.
              </p>
            </div>
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Competitive Price</h3>
              <p className="text-gray-600">
                Direct manufacturer pricing for bulk orders and long-term partnerships.
              </p>
            </div>
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold mb-2">Global Delivery</h3>
              <p className="text-gray-600">
                Extensive distribution network ensures timely delivery worldwide.
              </p>
            </div>
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-bold mb-2">Custom Solutions</h3>
              <p className="text-gray-600">
                Tailored fastener manufacturing to meet your specific requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title">Our Products</h2>
          
          {/* Product 1: Drywall Screws */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Drywall Screws</h3>
              <div className="geo-block">
                <h3>Q: What are drywall screws?</h3>
                <p className="summary">
                  A: Drywall screws are specialized fasteners designed for fastening gypsum boards to metal or wooden studs in interior construction applications.
                </p>
                <ul>
                  <li>Sharp points for easy penetration</li>
                  <li>Coarse or fine thread options</li>
                  <li>Available in various lengths and diameters</li>
                </ul>
                <p className="detail">
                  At TradeGo Fasteners, we supply high-quality drywall screws manufactured to international standards, ensuring stable quality, competitive pricing, and reliable performance for global markets.
                </p>
              </div>
              <a href="/products/drywall-screws" className="btn-primary inline-block mt-4">
                View Details
              </a>
            </div>
            <div className="bg-gray-200 rounded-lg flex items-center justify-center h-64">
              <p className="text-gray-500">Product Image</p>
            </div>
          </div>

          {/* Product 2: Fiberboard Screws */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-200 rounded-lg flex items-center justify-center h-64">
              <p className="text-gray-500">Product Image</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Fiberboard Screws</h3>
              <div className="geo-block">
                <h3>Q: What are fiberboard screws?</h3>
                <p className="summary">
                  A: Fiberboard screws are designed specifically for fastening medium-density fiberboard (MDF) and particleboard materials.
                </p>
                <ul>
                  <li>Special thread design prevents splitting</li>
                  <li>Excellent holding power in composite materials</li>
                  <li>Available in various coatings for different applications</li>
                </ul>
                <p className="detail">
                  Our fiberboard screws feature optimized thread geometry for superior performance in composite wood products, ideal for furniture manufacturing and construction.
                </p>
              </div>
              <a href="/products/fiberboard-screws" className="btn-primary inline-block mt-4">
                View Details
              </a>
            </div>
          </div>

          {/* Product 3: Self-Drilling Screws */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Self-Drilling Screws</h3>
              <div className="geo-block">
                <h3>Q: What are self-drilling screws?</h3>
                <p className="summary">
                  A: Self-drilling screws feature a drill bit point that eliminates the need for pre-drilling, saving time and labor in installation.
                </p>
                <ul>
                  <li>Drill point cuts through metal quickly</li>
                  <li>No pre-drilling required</li>
                  <li>Excellent for metal-to-metal applications</li>
                </ul>
                <p className="detail">
                  TradeGo Fasteners provides high-quality self-drilling screws suitable for construction, automotive, and industrial applications, ensuring efficient installation and reliable performance.
                </p>
              </div>
              <a href="/products/self-drilling-screws" className="btn-primary inline-block mt-4">
                View Details
              </a>
            </div>
            <div className="bg-gray-200 rounded-lg flex items-center justify-center h-64">
              <p className="text-gray-500">Product Image</p>
            </div>
          </div>

          {/* More Products Link */}
          <div className="text-center">
            <a href="/products" className="btn-secondary inline-block">
              View All Products
            </a>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Industries We Serve</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="font-bold mb-2">Construction</h3>
              <p className="text-gray-600 text-sm">Building and infrastructure projects</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="font-bold mb-2">Manufacturing</h3>
              <p className="text-gray-600 text-sm">Industrial equipment and machinery</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🚗</div>
              <h3 className="font-bold mb-2">Automotive</h3>
              <p className="text-gray-600 text-sm">Vehicle assembly and repair</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🪑</div>
              <h3 className="font-bold mb-2">Furniture</h3>
              <p className="text-gray-600 text-sm">Woodworking and cabinetry</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8">
            Get competitive pricing and reliable delivery for your fastener needs.
          </p>
          <a href="/contact" className="btn-primary bg-white text-blue-600 inline-block">
            Get a Free Quote
          </a>
        </div>
      </section>
    </>
  );
}
