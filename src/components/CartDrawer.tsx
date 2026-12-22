'use client';

import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs"
        onClick={closeCart}
      />
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-200">
          <h2 className="text-sm font-semibold tracking-[0.16em] uppercase text-neutral-900">
            Your Bag ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            onClick={closeCart}
            className="p-1.5 text-neutral-500 hover:text-black"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-neutral-300 mb-3" />
              <p className="text-sm text-neutral-600 mb-4">Your shopping bag is empty.</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="px-6 py-2.5 bg-neutral-900 text-white text-xs tracking-[0.15em] uppercase hover:bg-neutral-800"
              >
                Shop Bottoms
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex gap-4 pb-5 border-b border-neutral-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover bg-neutral-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-neutral-900 truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Size: {item.size} &bull; {item.color}
                  </p>
                  <p className="text-sm font-medium text-neutral-900 mt-1">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-neutral-300">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.quantity - 1)
                        }
                        className="p-1.5 text-neutral-600 hover:text-black"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-medium">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.quantity + 1)
                        }
                        className="p-1.5 text-neutral-600 hover:text-black"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size)}
                      className="text-neutral-400 hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-200 px-6 py-5 bg-neutral-50 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="font-semibold text-neutral-900">
                Rs. {subtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-[11px] text-neutral-500">
              {subtotal >= 3990
                ? 'You qualify for FREE nationwide delivery!'
                : `Add Rs. ${(3990 - subtotal).toLocaleString()} more for free delivery.`}
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full text-center py-3.5 bg-neutral-900 text-white text-xs font-medium tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
