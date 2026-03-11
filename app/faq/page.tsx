export default function FAQPage() {
  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 5-7 business days. Express shipping (2-3 days) and next-day delivery options are also available."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 100 countries worldwide. International shipping rates and delivery times vary by location."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy. Items must be unused, in original condition with tags attached. Contact us to initiate a return."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive a tracking number via email. You can track your package on our website or through the carrier's portal."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay."
    },
    {
      question: "Can I cancel or modify my order?",
      answer: "Orders can be cancelled or modified within 2 hours of placement. After that, please contact customer service for assistance."
    },
    {
      question: "Do you offer gift wrapping?",
      answer: "Yes, complimentary luxury gift wrapping is available at checkout. We also include a personalized gift message card."
    },
    {
      question: "How do I care for my luxury items?",
      answer: "Care instructions are included with each product. Generally, we recommend professional cleaning for delicate items and following the care label."
    },
    {
      question: "Do you have a loyalty program?",
      answer: "Yes! Join our Luxe Rewards program to earn points on every purchase, receive exclusive offers, and get early access to new collections."
    },
    {
      question: "What if my item arrives damaged?",
      answer: "We're sorry if that happens! Contact us immediately with photos of the damage. We'll arrange a replacement or full refund right away."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-charcoal/70 mb-12">
          Find answers to common questions about shopping with Luxe.
        </p>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-cream p-6 rounded-lg">
              <h3 className="font-semibold text-lg text-charcoal mb-3">
                {faq.question}
              </h3>
              <p className="text-charcoal/70">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-rosegold/10 p-8 rounded-lg text-center">
          <h2 className="font-semibold text-xl text-charcoal mb-3">
            Still have questions?
          </h2>
          <p className="text-charcoal/70 mb-4">
            Our customer service team is here to help.
          </p>
          <a
            href="/contact"
            className="inline-block bg-rosegold hover:bg-rosegold-dark text-white font-medium px-8 py-3 rounded transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
