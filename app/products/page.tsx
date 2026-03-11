'use client';

import Image from 'next/image';
import Link from 'next/link';
import { allProducts } from '@/lib/data';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useState } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState('newest');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);

  const categories = [
    { value: 'fashion', label: 'Fashion' },
    { value: 'luxury', label: 'Luxury Goods' },
    { value: 'home', label: 'Home & Lifestyle' },
    { value: 'beauty', label: 'Beauty' },
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' },
  ];

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category]);
    } else {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    }
  };

  let filteredProducts = [...allProducts];

  // Filter by category
  if (selectedCategories.length > 0) {
    filteredProducts = filteredProducts.filter(p =>
      selectedCategories.includes(p.category)
    );
  }

  // Filter by price
  filteredProducts = filteredProducts.filter(
    p => p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  // Sort products
  filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'popular':
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'All Products' },
          ]}
          className="mb-8"
        />

        <div className="mb-8">
          <h1 className="font-playfair text-4xl md:text-5xl text-charcoal mb-4">
            All Products
          </h1>
          <p className="text-charcoal/70">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-cream p-6 rounded-lg sticky top-24">
              <h2 className="font-semibold text-lg text-charcoal mb-4">Filters</h2>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-charcoal mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <Checkbox
                      key={category.value}
                      label={category.label}
                      checked={selectedCategories.includes(category.value)}
                      onChange={(e) =>
                        handleCategoryChange(category.value, e.target.checked)
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium text-charcoal mb-3">Price Range</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-charcoal/70">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setPriceRange([0, 5000]);
                }}
                className="w-full text-sm text-rosegold hover:text-rosegold-dark transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort */}
            <div className="flex justify-end mb-6">
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-48"
              />
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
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

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-charcoal/70">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
