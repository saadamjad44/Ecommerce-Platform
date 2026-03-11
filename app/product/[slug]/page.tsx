'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getProductBySlug, allProducts } from '@/lib/data';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/lib/cart-store';
import { useState } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    // TODO: Show toast notification
  };

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: product.category, href: `/category/${product.category}` },
            { label: product.name },
          ]}
          className="mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="relative h-[600px] mb-4 rounded-lg overflow-hidden">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.compareAtPrice && (
                <div className="absolute top-4 right-4 bg-rosegold text-white px-4 py-2 rounded-full font-medium">
                  {calculateDiscount(product.price, product.compareAtPrice)}% Off
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-24 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? 'border-rosegold'
                        : 'border-transparent hover:border-charcoal/20'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-charcoal/50 uppercase tracking-wide mb-2">
              {product.category} / {product.subcategory}
            </p>
            <h1 className="font-playfair text-4xl text-charcoal mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-semibold text-charcoal">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xl text-charcoal/50 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="text-charcoal/80 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selection */}
            {product.variants.size && product.variants.size.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-3">
                  Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.size.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 rounded transition-colors ${
                        selectedSize === size
                          ? 'border-rosegold bg-rosegold text-white'
                          : 'border-charcoal/20 hover:border-charcoal'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {product.variants.color && product.variants.color.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-3">
                  Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.color.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border-2 rounded transition-colors ${
                        selectedColor === color
                          ? 'border-rosegold bg-rosegold text-white'
                          : 'border-charcoal/20 hover:border-charcoal'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-charcoal mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border-2 border-charcoal/20 rounded hover:border-charcoal transition-colors"
                >
                  -
                </button>
                <span className="text-lg font-medium w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border-2 border-charcoal/20 rounded hover:border-charcoal transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 mb-8">
              <Button
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                className="flex-1"
                disabled={!product.inStock}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <button
                className="w-14 h-14 border-2 border-charcoal/20 rounded hover:border-rosegold hover:text-rosegold transition-colors flex items-center justify-center"
                aria-label="Add to wishlist"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-charcoal/10 pt-6">
              <h3 className="font-semibold text-charcoal mb-4">Product Details</h3>
              <ul className="space-y-2 text-sm text-charcoal/70">
                <li>• SKU: {product.id}</li>
                <li>• Category: {product.category}</li>
                <li>• Tags: {product.tags.join(', ')}</li>
                {product.inStock ? (
                  <li className="text-green-600">• In Stock</li>
                ) : (
                  <li className="text-red-600">• Out of Stock</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-charcoal/10 pt-16">
            <h2 className="font-playfair text-3xl text-charcoal mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/product/${relatedProduct.slug}`}
                  className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-medium text-charcoal mb-2 group-hover:text-rosegold transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <span className="text-lg font-semibold text-charcoal">
                      {formatPrice(relatedProduct.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
