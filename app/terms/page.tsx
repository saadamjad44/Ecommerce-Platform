export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Terms of Service
        </h1>
        <p className="text-sm text-charcoal/50 mb-8">Last updated: March 10, 2026</p>

        <div className="prose prose-lg max-w-none space-y-8 text-charcoal/70">
          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing and using Luxe&rsquo;s website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this site.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials on Luxe&rsquo;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>
            <p className="mt-4">Under this license you may not:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Remove any copyright or proprietary notations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">3. Product Information</h2>
            <p>
              We strive to provide accurate product descriptions and pricing. However, we do not warrant that product descriptions, pricing, or other content is accurate, complete, reliable, current, or error-free.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">4. Pricing and Payment</h2>
            <p>
              All prices are in USD and are subject to change without notice. We reserve the right to refuse or cancel any order for any reason, including pricing errors.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">5. Account Terms</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">6. Prohibited Uses</h2>
            <p>You may not use our site:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>For any unlawful purpose</li>
              <li>To solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, or state regulations</li>
              <li>To infringe upon intellectual property rights</li>
              <li>To transmit any harmful code or malware</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">7. Limitation of Liability</h2>
            <p>
              Luxe shall not be liable for any damages arising out of the use or inability to use our products or services, even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">8. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">9. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the site constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-2xl text-charcoal mb-4">10. Contact Information</h2>
            <p>
              Questions about the Terms of Service should be sent to us at legal@luxe.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
