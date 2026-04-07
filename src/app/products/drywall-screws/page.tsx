import type { Metadata } from 'next';
import ProductSchema from '@/components/schema/ProductSchema';
import FAQSchema from '@/components/schema/FAQSchema';

export const metadata: Metadata = {
  title: 'Drywall Screws | Professional Manufacturer & Supplier',
  description: 'High-quality drywall screws for gypsum board installation. Competitive pricing, OEM customization, stable export supply. Professional fastener manufacturer.',
  keywords: 'drywall screws, drywall screws manufacturer, drywall screws supplier, drywall screws exporter, gypsum board screws',
};

const faqs = [
  {
    question: 'What are drywall screws?',
    answer: 'Drywall screws are specialized fasteners designed for fastening gypsum boards to metal or wooden studs in interior construction applications. They feature sharp points for easy penetration and threads designed to hold securely in drywall material.',
  },
  {
    question: 'What materials are used for drywall screws?',
    answer: 'Drywall screws are typically made from carbon steel (C1022) with various surface treatments including phosphate, zinc plating, or ceramic coating for corrosion resistance.',
  },
  {
    question: 'What are the common sizes of drywall screws?',
    answer: 'Common sizes range from 1 inch (25mm) to 3 inches (75mm) in length, with diameters typically ranging from #6 to #10. The most popular sizes are 1-5/8", 2", and 2-1/2".',
  },
  {
    question: 'What is the difference between coarse and fine thread drywall screws?',
    answer: 'Coarse thread drywall screws are designed for wood studs, providing better holding power in wood materials. Fine thread drywall screws are designed for metal studs, with sharper threads that cut into metal more effectively.',
  },
  {
    question: 'Do you offer custom drywall screws?',
    answer: 'Yes, we offer OEM and custom manufacturing services for drywall screws. We can customize sizes, surface finishes, packaging, and private labeling according to your requirements.',
  },
];

export default function DrywallScrewsPage() {
  const specifications = [
    { name: 'Material', value: 'Carbon Steel C1022' },
    { name: 'Surface Finish', value: 'Phosphated, Zinc Plated, Ceramic Coated' },
    { name: 'Thread Type', value: 'Coarse Thread, Fine Thread' },
    { name: 'Head Type', value: 'Bugle Head, Flat Head' },
    { name: 'Drive Type', value: 'Phillips #2' },
    { name: 'Length Range', value: '25mm - 75mm (1" - 3")' },
    { name: 'Diameter', value: '#6 - #10 (3.5mm - 4.8mm)' },
    { name: 'Standards', value: 'DIN 7505, ASTM C1002' },
  ];

  const applications = [
    'Gypsum board and drywall installation',
    'Interior wall and ceiling systems',
    'Metal and wooden stud fastening',
    'Residential and commercial construction projects',
    'DIY and home improvement projects',
  ];

  const advantages = [
    'Sharp points for easy penetration',
    'Optimized thread design for secure holding',
    'Corrosion-resistant surface treatments',
    'Consistent quality and performance',
    'Competitive pricing for bulk orders',
    'OEM customization available',
  ];

  return (
    <>
      <ProductSchema
        name="Drywall Screws"
        description="High-quality drywall screws for gypsum board installation. Competitive pricing, OEM customization, stable export supply."
        category="Fasteners > Screws > Drywall Screws"
        material={['Carbon Steel', 'Stainless Steel']}
      />
      <FAQSchema faqs={faqs} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">
                Drywall Screws
              </h1>
              <p className="text-xl mb-6">
                Professional manufacturer of high-quality drywall screws for construction and renovation projects.
              </p>
              <a href="/contact" className="btn-primary bg-white text-blue-600 inline-block">
                Request a Quote
              </a>
            </div>
            <div className="bg-white/10 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Quick Specifications</h3>
              <ul className="space-y-2">
                <li>✓ Material: Carbon Steel C1022</li>
                <li>✓ Surface: Phosphated / Zinc Plated</li>
                <li>✓ Thread: Coarse & Fine Thread</li>
                <li>✓ Length: 25mm - 75mm</li>
                <li>✓ OEM Customization Available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-12">
        <div className="container-custom">
          <div className="geo-block">
            <h3>Q: What are drywall screws?</h3>
            <p className="summary">
              A: Drywall screws are specialized fasteners designed for fastening gypsum boards to metal or wooden studs in interior construction applications.
            </p>
            <ul>
              <li>Sharp points for easy penetration into drywall and studs</li>
              <li>Coarse thread for wood studs, fine thread for metal studs</li>
              <li>Bugle head design prevents damage to drywall surface</li>
              <li>Available in various lengths and coatings</li>
            </ul>
            <p className="detail">
              At TradeGo Fasteners, we supply high-quality drywall screws manufactured to international standards, ensuring stable quality, competitive pricing, and reliable performance for global markets. With strong export experience, we support wholesalers, distributors, OEM buyers, and project contractors worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Technical Specifications</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Property</th>
                  <th className="px-6 py-3 text-left">Specification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {specifications.map((spec, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold">{spec.name}</td>
                    <td className="px-6 py-4 text-gray-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-12">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Applications</h2>
          <div className="geo-block">
            <h3>Q: What are the applications of drywall screws?</h3>
            <p className="summary">
              A: Drywall screws are widely used in construction and renovation projects for fastening gypsum boards to studs.
            </p>
            <ul>
              {applications.map((app, index) => (
                <li key={index}>{app}</li>
              ))}
            </ul>
            <p className="detail">
              Our drywall screws are ideal for construction companies, distributors, and large-scale building projects. The screws are designed to provide secure fastening while preventing damage to the drywall surface.
            </p>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Why Choose Our Drywall Screws?</h2>
          <div className="geo-block">
            <h3>Q: What are the advantages of TradeGo drywall screws?</h3>
            <p className="summary">
              A: TradeGo Fasteners provides high-quality drywall screws with competitive pricing and reliable performance for global markets.
            </p>
            <ul>
              {advantages.map((adv, index) => (
                <li key={index}>{adv}</li>
              ))}
            </ul>
            <p className="detail">
              We focus on long-term cooperation by offering reliable quality, competitive pricing, and flexible OEM services for global partners. Our manufacturing facilities ensure consistent quality and timely delivery.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card p-6">
                <h3 className="text-lg font-bold text-blue-600 mb-3">
                  Q: {faq.question}
                </h3>
                <p className="text-gray-600">
                  A: {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8">
            Get competitive pricing and reliable delivery for your drywall screw needs.
          </p>
          <a href="/contact" className="btn-primary bg-white text-blue-600 inline-block">
            Get a Free Quote
          </a>
        </div>
      </section>
    </>
  );
}
