'use client';

import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [openSection, setOpenSection] = useState<string | null>('description');

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
        )
      : null;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addItem({
      productId: product.id,
      name: product.name,
      color: product.color,
      size: selectedSize,
      price: product.price,
      quantity: 1,
      image: product.images[0] || '/images/trouser-white.png',
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Product Image */}
      <div className="lg:col-span-7">
        <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden">
          <img
            src={product.images[0] || '/images/trouser-white.png'}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {discount && (
            <span className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-semibold tracking-wider uppercase px-3 py-1">
              {discount}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="lg:col-span-5 flex flex-col">
        <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
          {product.category === 'dress-pants' ? 'Slim-Fit Dress Pants' : 'Relaxed Trousers'} &bull;{' '}
          {product.color}
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mt-2">
          {product.name}
        </h1>

        <div className="flex items-center gap-3 mt-4">
          <span
            className={`text-xl font-semibold ${
              discount ? 'text-red-600' : 'text-neutral-900'
            }`}
          >
            Rs. {product.price.toLocaleString()}
          </span>
          {discount && product.compareAtPrice && (
            <span className="text-base text-neutral-400 line-through">
              Rs. {product.compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Size Selector */}
        <div className="mt-8">
          <div className="flex items-center justify-between text-xs mb-3">
            <span className="font-medium uppercase tracking-wider text-neutral-700">
              Size
            </span>
            <span className="text-neutral-500">Selected: {selectedSize}</span>
          </div>
          <div className="grid grid-cols-5 gap-2.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`py-3 text-xs font-medium border transition-colors ${
                  selectedSize === size
                    ? 'border-neutral-950 bg-neutral-950 text-white'
                    : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className={`mt-8 w-full py-4 text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
            product.inStock
              ? 'bg-neutral-950 text-white hover:bg-neutral-800'
              : 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
          }`}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>

        {/* Guarantees */}
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-600 border-b border-neutral-200 pb-6">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-neutral-900" /> Cash on delivery
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-neutral-900" /> Delivery Rs. 200, free over Rs. 3,990
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-neutral-900" /> 30-day exchange
          </span>
        </div>

        {/* Accordions */}
        <div className="divide-y divide-neutral-200">
          <div>
            <button
              type="button"
              onClick={() =>
                setOpenSection(openSection === 'description' ? null : 'description')
              }
              className="w-full py-4 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-neutral-900"
            >
              <span>Description</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === 'description' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSection === 'description' && (
              <p className="pb-4 text-sm text-neutral-600 leading-relaxed">
                {product.description}
              </p>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() =>
                setOpenSection(openSection === 'returns' ? null : 'returns')
              }
              className="w-full py-4 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-neutral-900"
            >
              <span>Returns &amp; Exchanges</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === 'returns' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSection === 'returns' && (
              <p className="pb-4 text-sm text-neutral-600 leading-relaxed">
                We offer a hassle-free 30-day exchange policy on all unworn MIRSAN
                bottoms with original tags attached.
              </p>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() =>
                setOpenSection(openSection === 'shipping' ? null : 'shipping')
              }
              className="w-full py-4 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-neutral-900"
            >
              <span>Shipping</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openSection === 'shipping' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSection === 'shipping' && (
              <p className="pb-4 text-sm text-neutral-600 leading-relaxed">
                Standard nationwide delivery takes 2–4 business days. Flat Rs. 200
                shipping fee, or FREE on orders above Rs. 3,990.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
