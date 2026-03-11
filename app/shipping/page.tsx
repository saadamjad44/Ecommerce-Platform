export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Shipping Information
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Delivery Options</h2>
            <div className="space-y-4 text-charcoal/70">
              <div className="bg-cream p-6 rounded-lg">
                <h3 className="font-medium text-charcoal mb-2">Standard Shipping - FREE</h3>
                <p>Delivery in 5-7 business days. Available on all orders over $100.</p>
              </div>
              <div className="bg-cream p-6 rounded-lg">
                <h3 className="font-medium text-charcoal mb-2">Express Shipping - $25</h3>
                <p>Delivery in 2-3 business days.</p>
              </div>
              <div className="bg-cream p-6 rounded-lg">
                <h3 className="font-medium text-charcoal mb-2">Next Day Delivery - $50</h3>
                <p>Order before 2 PM for next business day delivery.</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">International Shipping</h2>
            <p className="text-charcoal/70 mb-4">
              We ship to over 100 countries worldwide. International shipping rates are calculated at checkout based on destination and package weight.
            </p>
            <p className="text-charcoal/70">
              Delivery times vary by location, typically 7-14 business days. Customs duties and taxes may apply.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Order Tracking</h2>
            <p className="text-charcoal/70">
              Once your order ships, you&rsquo;ll receive a tracking number via email. You can track your package through our website or the carrier&rsquo;s tracking portal.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
