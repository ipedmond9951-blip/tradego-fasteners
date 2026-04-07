import type { Metadata } from 'next';
import OrganizationSchema from '@/components/schema/OrganizationSchema';

export const metadata: Metadata = {
  title: 'Contact Us | Get a Quote',
  description: 'Contact TradeGo Fasteners for fastener inquiries, quotes, and support. We respond within 24 hours with competitive pricing for your fastener needs.',
  keywords: 'contact fastener manufacturer, fastener inquiry, fastener quote',
};

export default function ContactPage() {
  return (
    <>
      <OrganizationSchema />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl max-w-2xl">
            Get in touch with our team for fastener inquiries, quotes, and technical support.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Get a Quote</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Your Company"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+1-XXX-XXX-XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Product Interest *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a product category</option>
                    <option value="drywall-screws">Drywall Screws</option>
                    <option value="fiberboard-screws">Fiberboard Screws</option>
                    <option value="self-drilling-screws">Self-Drilling Screws</option>
                    <option value="bolts">Bolts</option>
                    <option value="nuts">Nuts</option>
                    <option value="custom">Custom Fasteners</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Quantity
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 10 tons, 500 cartons"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Please describe your requirements, specifications, or questions..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              
              <div className="space-y-8">
                <div className="card p-6">
                  <div className="flex items-start">
                    <div className="text-3xl mr-4">📧</div>
                    <div>
                      <h3 className="font-bold mb-2">Email</h3>
                      <p className="text-gray-600">info@tradego-fasteners.com</p>
                      <p className="text-sm text-gray-500 mt-2">
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-start">
                    <div className="text-3xl mr-4">📞</div>
                    <div>
                      <h3 className="font-bold mb-2">Phone</h3>
                      <p className="text-gray-600">+86-XXX-XXXX-XXXX</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Monday - Friday: 9:00 AM - 6:00 PM (GMT+8)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-start">
                    <div className="text-3xl mr-4">📍</div>
                    <div>
                      <h3 className="font-bold mb-2">Address</h3>
                      <p className="text-gray-600">
                        China
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        [Detailed address will be provided]
                      </p>
                    </div>
                  </div>
                </div>

                <div className="card p-6 bg-blue-50">
                  <h3 className="font-bold mb-4">Why Choose TradeGo Fasteners?</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Quality products meeting international standards</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Competitive manufacturer pricing</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Global delivery to all major markets</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>OEM and custom solutions</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>24-hour response guarantee</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <p className="text-gray-500">Map Location</p>
          </div>
        </div>
      </section>
    </>
  );
}
