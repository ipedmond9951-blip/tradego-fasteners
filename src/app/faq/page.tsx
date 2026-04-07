import type { Metadata } from 'next';
import FAQSchema from '@/components/schema/FAQSchema';

export const metadata: Metadata = {
  title: 'FAQ | Frequently Asked Questions',
  description: 'Find answers to common questions about our fastener products, ordering process, shipping, and technical support. Comprehensive FAQ for fastener buyers.',
  keywords: 'fastener FAQ, fastener questions, fastener help, hardware FAQ',
};

const faqCategories = {
  general: {
    title: 'General Questions',
    faqs: [
      {
        question: 'What types of fasteners do you manufacture?',
        answer: 'We manufacture a wide range of fasteners including drywall screws, fiberboard screws, self-drilling screws, hex bolts, carriage bolts, hex nuts, lock nuts, and custom fasteners. Our products are suitable for construction, manufacturing, automotive, furniture, and other industrial applications.',
      },
      {
        question: 'Do you offer custom fastener manufacturing?',
        answer: 'Yes, we offer OEM and custom manufacturing services. We can customize sizes, materials, surface finishes, thread types, and packaging according to your specific requirements. We also provide private labeling services for distributors and wholesalers.',
      },
      {
        question: 'What is your minimum order quantity (MOQ)?',
        answer: 'Our standard MOQ varies by product type, typically ranging from 1 ton to 5 tons. For custom orders or special specifications, MOQ may be higher. We can discuss flexible options for long-term partnerships and trial orders.',
      },
      {
        question: 'Do you provide samples?',
        answer: 'Yes, we provide samples for quality evaluation. Standard samples are free, while custom samples may require a small fee. Samples are typically shipped within 3-5 business days.',
      },
      {
        question: 'What certifications do your products have?',
        answer: 'Our products meet international standards including ISO, ASTM, DIN, JIS, and GB standards. We can provide quality certificates, material certificates, and test reports upon request.',
      },
    ],
  },
  products: {
    title: 'Product Questions',
    faqs: [
      {
        question: 'What is the difference between coarse thread and fine thread drywall screws?',
        answer: 'Coarse thread drywall screws are designed for wood studs, providing better holding power in wood materials with wider thread spacing. Fine thread drywall screws are designed for metal studs, with sharper and more closely spaced threads that cut into metal more effectively.',
      },
      {
        question: 'What materials are used for your fasteners?',
        answer: 'We use various materials including carbon steel (C1022, C1018, etc.), stainless steel (SS304, SS316), alloy steel, brass, and aluminum. Material selection depends on the application requirements for strength, corrosion resistance, and cost.',
      },
      {
        question: 'What surface finishes do you offer?',
        answer: 'We offer multiple surface treatments including phosphating, zinc plating (electroplated and hot-dipped), ceramic coating, dacromet coating, black oxide, and powder coating. Each finish provides different levels of corrosion resistance and aesthetic appearance.',
      },
      {
        question: 'What are the standard sizes for drywall screws?',
        answer: 'Common drywall screw sizes range from 1 inch (25mm) to 3 inches (75mm) in length. Diameters typically range from #6 (3.5mm) to #10 (4.8mm). The most popular sizes are 1-5/8", 2", and 2-1/2" for standard drywall installation.',
      },
      {
        question: 'What grades of bolts do you supply?',
        answer: 'We supply bolts in various grades including Grade 4.8, 8.8, 10.9, and 12.9 for carbon steel, ASTM A325 and A490 for structural applications, ASTM A193 B7 for high-temperature applications, and ASTM A320 L7 for low-temperature environments.',
      },
    ],
  },
  ordering: {
    title: 'Ordering & Pricing',
    faqs: [
      {
        question: 'How do I request a quote?',
        answer: 'You can request a quote through our website contact form, email us at [email], or call us directly. Please provide product specifications, quantity, destination, and any special requirements. We typically respond within 24 hours with a detailed quotation.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept T/T (bank transfer), L/C (letter of credit), Western Union, and PayPal for sample orders. Payment terms can be negotiated based on order value and customer credit history.',
      },
      {
        question: 'Do you offer volume discounts?',
        answer: 'Yes, we offer competitive pricing with volume discounts for bulk orders. The discount percentage increases with order quantity. Long-term partnership agreements can secure preferential pricing and priority production.',
      },
      {
        question: 'What is your lead time?',
        answer: 'Standard products typically have a lead time of 15-25 days. Custom orders may require 25-40 days depending on complexity and quantity. We can expedite production for urgent orders with additional charges.',
      },
      {
        question: 'Can I cancel or modify my order?',
        answer: 'Orders can be modified or cancelled before production begins. Once production has started, modifications may incur additional costs. Please contact our sales team immediately if you need to make changes.',
      },
    ],
  },
  shipping: {
    title: 'Shipping & Delivery',
    faqs: [
      {
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship worldwide to all major markets including North America, Europe, Middle East, Southeast Asia, Africa, and South America. We work with reliable freight forwarders to ensure timely and cost-effective delivery.',
      },
      {
        question: 'What shipping methods do you use?',
        answer: 'We offer various shipping options including sea freight (FCL/LCL), air freight, and express delivery. Shipping method depends on order quantity, urgency, and destination. We provide CIF, FOB, and EXW terms.',
      },
      {
        question: 'How much does shipping cost?',
        answer: 'Shipping cost depends on weight/volume, destination, shipping method, and current freight rates. We can provide estimated shipping costs in your quotation. For large orders, we recommend sea freight for cost efficiency.',
      },
      {
        question: 'What documents do you provide for customs clearance?',
        answer: 'We provide complete export documentation including commercial invoice, packing list, bill of lading, certificate of origin, quality certificate, and any specific certificates required by destination country regulations.',
      },
      {
        question: 'How long does delivery take?',
        answer: 'Delivery time varies by shipping method and destination: Express (3-7 days), Air freight (7-15 days), Sea freight to Asia (15-25 days), to Europe/America (25-40 days), to Africa (30-45 days).',
      },
    ],
  },
  technical: {
    title: 'Technical Support',
    faqs: [
      {
        question: 'Do you provide technical drawings?',
        answer: 'Yes, we can provide technical drawings, CAD files, and 3D models for our standard and custom products. These documents help engineers and designers integrate our fasteners into their projects.',
      },
      {
        question: 'How do I choose the right fastener for my application?',
        answer: 'Consider factors including load requirements, material being fastened, environmental conditions (corrosion, temperature), installation method, and aesthetic requirements. Our technical team can provide recommendations based on your specific application.',
      },
      {
        question: 'What testing do your products undergo?',
        answer: 'Our products undergo comprehensive testing including tensile strength testing, hardness testing, torque testing, salt spray testing for corrosion resistance, and dimensional inspection. Test reports are available upon request.',
      },
      {
        question: 'Do you offer installation guides?',
        answer: 'Yes, we provide installation guides and technical resources for various fastener applications. These include recommended installation procedures, torque specifications, and best practices for different materials and environments.',
      },
      {
        question: 'Can you help with fastener selection for special applications?',
        answer: 'Absolutely. Our engineering team can assist with fastener selection for special applications including high-temperature environments, corrosive environments, vibration-prone applications, and critical structural connections.',
      },
    ],
  },
};

export default function FAQPage() {
  const allFaqs = Object.values(faqCategories).flatMap((cat) => cat.faqs);

  return (
    <>
      <FAQSchema faqs={allFaqs} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl max-w-2xl">
            Find answers to common questions about our fastener products, ordering process, shipping, and technical support.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-12">
        <div className="container-custom">
          <div className="space-y-12">
            {Object.entries(faqCategories).map(([key, category]) => (
              <div key={key}>
                <h2 className="text-3xl font-bold mb-6">{category.title}</h2>
                <div className="space-y-4">
                  {category.faqs.map((faq, index) => (
                    <details
                      key={index}
                      className="card p-6 cursor-pointer group"
                    >
                      <summary className="font-semibold text-lg text-blue-600 flex justify-between items-center">
                        {faq.question}
                        <span className="text-blue-600 group-open:rotate-180 transition-transform">
                          ▼
                        </span>
                      </summary>
                      <p className="mt-4 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl mb-8">
            Our team is ready to help with any questions about our products and services.
          </p>
          <a href="/contact" className="btn-primary bg-white text-blue-600 inline-block">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
