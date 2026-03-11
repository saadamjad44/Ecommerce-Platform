'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/data';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { notFound } from 'next/navigation';

const categoryNames: Record<string, string> = {
  fashion: 'Fashion & Apparel',
  luxury: 'Luxury Goods',
  home: 'Home & Lifestyle',
  beauty: 'Beauty & Cosmetics',
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const products = getProductsByCategory(params.slug);
  const categoryName = categoryNames[params.slug];

  if (!categoryName || products.length === 0) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: categoryName },
          ]}
          className="mb-8"
        />

        <div className="mb-12">
          <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-4">
            {categoryName}
          </h1>
          <p className="text-lg text-charcoal/70">
            {products.length} products available
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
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
                    {calculateDiscount(product.price, product.compareAtPrice)}% Off
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="text-xs text-charcoal/50 uppercase tracking-wide mb-2">
                  {product.subcategory}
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
      </div>
    </div>
  );
}
