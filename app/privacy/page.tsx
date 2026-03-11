export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Privacy Policy
        </h1>
        <p className="text-sm text-charcoal/50 mb-8">Last updated: March 10, 2026</p>

        <div className="prose prose-lg max-w-none space-y-8 text-charcoal/70">
          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Introduction</h2>
            <p>
              At Luxe, we respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Information We Collect</h2>
            <p>We collect information that you provide directly to us, including:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Name, email address, and contact information</li>
              <li>Shipping and billing addresses</li>
              <li>Payment information (processed securely through our payment providers)</li>
              <li>Order history and preferences</li>
              <li>Communications with customer service</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Prevent fraud and enhance security</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Object to data processing</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">Contact Us</h2>
            <p>
              If you have questions about this privacy policy or our data practices, please contact us at privacy@luxe.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
