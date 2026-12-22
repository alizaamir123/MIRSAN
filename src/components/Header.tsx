'use client';

import Link from 'next/link';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <div className="bg-neutral-950 text-white text-[11px] tracking-[0.18em] uppercase text-center py-2 px-4">
        Free Delivery on Orders Over Rs. 3,990 &bull; Cash on Delivery Available
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 -ml-2 text-neutral-800"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="MIRSAN"
            className="h-11 w-auto object-contain"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[11px] font-medium tracking-[0.16em] uppercase text-neutral-700">
          <Link href="/" className="hover:text-black transition-colors py-1">
            Home
          </Link>
          <Link href="/shop" className="hover:text-black transition-colors py-1">
            All Bottoms
          </Link>
          <Link
            href="/shop?category=trousers"
            className="hover:text-black transition-colors"
          >
            Trousers
          </Link>
          <Link
            href="/shop?category=dress-pants"
            className="hover:text-black transition-colors"
          >
            Dress Pants
          </Link>
          <Link href="/about" className="hover:text-black transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-black transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="p-1.5 text-neutral-800 hover:text-black transition-colors"
            aria-label="Account"
          >
            <User className="w-5 h-5" />
          </Link>
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-neutral-900 hover:opacity-75 transition-opacity"
            aria-label="Open cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 text-[10px] font-semibold bg-neutral-900 text-white rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-3 text-xs font-medium tracking-[0.15em] uppercase">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            Home
          </Link>
          <Link
            href="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            All Bottoms
          </Link>
          <Link
            href="/shop?category=trousers"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            Trousers
          </Link>
          <Link
            href="/shop?category=dress-pants"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            Dress Pants
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            Contact Us
          </Link>
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-neutral-800"
          >
            Account / Sign In
          </Link>
        </div>
      )}
    </header>
  );
}
