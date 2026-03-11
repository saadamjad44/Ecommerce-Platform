'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/cart-store';
import { useState } from 'react';
import { SearchModal } from './SearchModal';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-charcoal/10">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="font-playfair text-2xl sm:text-3xl text-charcoal">
              Luxe
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/products"
              className="text-charcoal hover:text-rosegold transition-colors"
            >
              All Products
            </Link>
            <Link
              href="/category/fashion"
              className="text-charcoal hover:text-rosegold transition-colors"
            >
              Fashion
            </Link>
            <Link
              href="/category/luxury"
              className="text-charcoal hover:text-rosegold transition-colors"
            >
              Luxury Goods
            </Link>
            <Link
              href="/category/home"
              className="text-charcoal hover:text-rosegold transition-colors"
            >
              Home
            </Link>
            <Link
              href="/category/beauty"
              className="text-charcoal hover:text-rosegold transition-colors"
            >
              Beauty
            </Link>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:bg-cream rounded-full transition-colors"
              aria-label="Search"
            >
              <svg
                className="w-6 h-6 text-charcoal"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Account Icon */}
            <Link
              href="/account/profile"
              className="p-2 hover:bg-cream rounded-full transition-colors"
              aria-label="Account"
            >
              <svg
                className="w-6 h-6 text-charcoal"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </Link>

            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative p-2 hover:bg-cream rounded-full transition-colors"
              aria-label="Shopping cart"
            >
              <svg
                className="w-6 h-6 text-charcoal"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rosegold text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-cream rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6 text-charcoal"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-charcoal/10">
            <div className="flex flex-col space-y-4">
              <Link
                href="/products"
                className="text-charcoal hover:text-rosegold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                All Products
              </Link>
              <Link
                href="/category/fashion"
                className="text-charcoal hover:text-rosegold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Fashion
              </Link>
              <Link
                href="/category/luxury"
                className="text-charcoal hover:text-rosegold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Luxury Goods
              </Link>
              <Link
                href="/category/home"
                className="text-charcoal hover:text-rosegold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/category/beauty"
                className="text-charcoal hover:text-rosegold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Beauty
              </Link>
            </div>
          </nav>
        )}
      </div>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};
