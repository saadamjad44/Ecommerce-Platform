'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { searchProducts } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';

export const SearchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchProducts>>([]);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.trim().length > 0) {
      const searchResults = searchProducts(searchQuery);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-3 border border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-rosegold text-lg"
          autoFocus
        />

        {query.trim().length > 0 && (
          <div className="max-h-96 overflow-y-auto">
            {results.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-charcoal/60">
                  Found {results.length} {results.length === 1 ? 'product' : 'products'}
                </p>
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={onClose}
                    className="flex gap-4 p-3 hover:bg-cream rounded-lg transition-colors"
                  >
                    <div className="relative w-20 h-20 flex-shrink-0 rounded overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-charcoal hover:text-rosegold transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-charcoal/60 capitalize">
                        {product.category} • {product.subcategory}
                      </p>
                      <p className="text-lg font-semibold text-charcoal mt-1">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-charcoal/60">No products found for &ldquo;{query}&rdquo;</p>
                <p className="text-sm text-charcoal/50 mt-2">
                  Try searching with different keywords
                </p>
              </div>
            )}
          </div>
        )}

        {query.trim().length === 0 && (
          <div className="py-8 text-center text-charcoal/60">
            <p>Start typing to search products...</p>
          </div>
        )}
      </div>
    </Modal>
  );
};
