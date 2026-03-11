import Link from 'next/link';
import Image from 'next/image';
import { featuredProducts } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const categories = [
    {
      name: 'Fashion',
      slug: 'fashion',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
      count: 15,
    },
    {
      name: 'Luxury Goods',
      slug: 'luxury',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
      count: 15,
    },
    {
      name: 'Home & Lifestyle',
      slug: 'home',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
      count: 15,
    },
    {
      name: 'Beauty',
      slug: 'beauty',
      image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800',
      count: 15,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] bg-cream">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600"
            alt="Luxury shopping experience"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="relative h-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <h1 className="font-playfair text-5xl md:text-7xl text-charcoal mb-6 leading-tight">
              Curated Luxury for the Modern Lifestyle
            </h1>
            <p className="text-xl text-charcoal/70 mb-8 leading-relaxed">
              Discover exceptional quality and timeless elegance across fashion, home, beauty, and lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" variant="primary">
                  Shop Collection
                </Button>
              </Link>
              <Link href="/category/fashion">
                <Button size="lg" variant="ghost">
                  Explore Fashion
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl text-charcoal mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-charcoal/70">
              Explore our curated collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group relative h-96 overflow-hidden rounded-lg"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-playfair text-2xl mb-2">{category.name}</h3>
                  <p className="text-white/80 text-sm">{category.count} Products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-cream">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl text-charcoal mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-charcoal/70">
              Handpicked selections from our luxury collection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.slice(0, 8).map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {product.compareAtPrice && (
                    <div className="absolute top-4 right-4 bg-rosegold text-white px-3 py-1 rounded-full text-sm font-medium">
                      Sale
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs text-charcoal/50 uppercase tracking-wide mb-2">
                    {product.category}
                  </p>
                  <h3 className="font-medium text-charcoal mb-2 group-hover:text-rosegold transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-charcoal">
                      {formatPrice(product.price)}
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-sm text-charcoal/50 line-through">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="secondary">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl text-charcoal mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Mitchell',
                role: 'Fashion Enthusiast',
                text: 'The quality and attention to detail is unmatched. Every piece I\'ve purchased has exceeded my expectations.',
              },
              {
                name: 'James Anderson',
                role: 'Interior Designer',
                text: 'Their home collection is absolutely stunning. The craftsmanship and design aesthetic are truly exceptional.',
              },
              {
                name: 'Emily Chen',
                role: 'Beauty Blogger',
                text: 'I\'ve found my go-to destination for luxury beauty products. The curation is impeccable and the service outstanding.',
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-cream p-8 rounded-lg">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-charcoal">{testimonial.name}</p>
                  <p className="text-sm text-charcoal/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-cream border-t border-charcoal/10">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-rosegold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-rosegold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg text-charcoal mb-2">Secure Payment</h3>
              <p className="text-charcoal/70 text-sm">All transactions are encrypted and secure</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-rosegold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-rosegold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg text-charcoal mb-2">Free Shipping</h3>
              <p className="text-charcoal/70 text-sm">Complimentary shipping on all orders</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-rosegold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-rosegold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg text-charcoal mb-2">Easy Returns</h3>
              <p className="text-charcoal/70 text-sm">30-day return policy on all items</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
