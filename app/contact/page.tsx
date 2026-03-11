export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">
          Contact Us
        </h1>
        <p className="text-lg text-charcoal/70 mb-12">
          We&rsquo;d love to hear from you. Get in touch with our team.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="font-semibold text-xl text-charcoal mb-4">Get in Touch</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-charcoal mb-1">Email</h3>
                <a href="mailto:hello@luxe.com" className="text-rosegold hover:text-rosegold-dark">
                  hello@luxe.com
                </a>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-1">Phone</h3>
                <a href="tel:+1234567890" className="text-rosegold hover:text-rosegold-dark">
                  +1 (234) 567-890
                </a>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-1">Address</h3>
                <p className="text-charcoal/70">
                  123 Luxury Avenue<br />
                  New York, NY 10001<br />
                  United States
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-xl text-charcoal mb-4">Business Hours</h2>
            <div className="space-y-2 text-charcoal/70">
              <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
              <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
              <p><strong>Sunday:</strong> Closed</p>
            </div>
          </div>
        </div>

        <div className="bg-cream p-8 rounded-lg">
          <h2 className="font-semibold text-xl text-charcoal mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="px-4 py-3 border border-charcoal/20 rounded focus:outline-none focus:ring-2 focus:ring-rosegold"
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                className="px-4 py-3 border border-charcoal/20 rounded focus:outline-none focus:ring-2 focus:ring-rosegold"
                required
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border border-charcoal/20 rounded focus:outline-none focus:ring-2 focus:ring-rosegold"
              required
            />
            <textarea
              placeholder="Your Message"
              rows={6}
              className="w-full px-4 py-3 border border-charcoal/20 rounded focus:outline-none focus:ring-2 focus:ring-rosegold"
              required
            />
            <button
              type="submit"
              className="bg-rosegold hover:bg-rosegold-dark text-white font-medium px-8 py-3 rounded transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
