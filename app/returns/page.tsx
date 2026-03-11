export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Returns & Exchanges
        </h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">30-Day Return Policy</h2>
            <p className="text-charcoal/70 mb-4">
              We want you to be completely satisfied with your purchase. If you&rsquo;re not happy with your order, you can return it within 30 days of delivery for a full refund.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Return Conditions</h2>
            <ul className="list-disc list-inside space-y-2 text-charcoal/70">
              <li>Items must be unused and in original condition</li>
              <li>Original packaging and tags must be intact</li>
              <li>Proof of purchase required</li>
              <li>Sale items are final sale unless defective</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">How to Return</h2>
            <ol className="list-decimal list-inside space-y-2 text-charcoal/70">
              <li>Contact our customer service team at returns@luxe.com</li>
              <li>Receive your return authorization and shipping label</li>
              <li>Pack your items securely with original packaging</li>
              <li>Ship your return using the provided label</li>
              <li>Refund processed within 5-7 business days of receipt</li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Exchanges</h2>
            <p className="text-charcoal/70">
              Need a different size or color? Contact us and we&rsquo;ll arrange an exchange. Exchange shipping is free within the US.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
