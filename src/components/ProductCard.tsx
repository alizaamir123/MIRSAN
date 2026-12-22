'use client';

import Link from 'next/link';
import { Product } from '@/lib/types';

export default function ProductCard({ product }: { product: Product }) {
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
        )
      : null;

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden mb-3">
        <img
          src={product.images[0] || '/images/trouser-white.png'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount && product.inStock && (
          <span className="absolute top-3 right-3 bg-blue-600 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1">
            {discount}% OFF
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-x-4 bottom-4 bg-white/95 py-2 text-center text-[11px] font-semibold tracking-[0.15em] uppercase text-neutral-900">
            Out of Stock
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-[11px] uppercase tracking-[0.12em] text-neutral-500">
          {product.category === 'dress-pants' ? 'Dress Pants' : 'Trousers'} &bull;{' '}
          {product.color}
        </p>
        <h3 className="text-sm font-medium text-neutral-900 group-hover:underline">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 text-sm">
          <span
            className={
              discount ? 'font-semibold text-red-600' : 'font-medium text-neutral-900'
            }
          >
            Rs. {product.price.toLocaleString()}
          </span>
          {discount && product.compareAtPrice && (
            <span className="text-neutral-400 line-through text-xs">
              Rs. {product.compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
