'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  const shippingFee = subtotal >= 3990 || subtotal === 0 ? 0 : 200;
  const totalAmount = subtotal + shippingFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress,
          city,
          items,
          totalAmount,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not place order');
        setLoading(false);
        return;
      }

      setOrderId(data.order.id);
      clearCart();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
        <h1 className="text-2xl font-semibold text-neutral-900">
          Order Confirmed!
        </h1>
        <p className="text-sm text-neutral-600 mt-2">
          Thank you for shopping with <strong>MIRSAN</strong>. Your order{' '}
          <span className="font-mono font-semibold text-neutral-900">
            {orderId}
          </span>{' '}
          has been received and will be delivered via Cash on Delivery.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-8 px-8 py-3.5 bg-neutral-900 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900">
          Your Bag is Empty
        </h1>
        <p className="text-sm text-neutral-600 mt-2">
          Add some MIRSAN bottoms to your bag before checking out.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-6 px-8 py-3.5 bg-neutral-900 text-white text-xs font-semibold tracking-[0.18em] uppercase"
        >
          Shop Bottoms
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-semibold text-neutral-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-800">
            Shipping Details (Cash on Delivery)
          </h2>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-900"
              placeholder="Ali Khan"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-900"
                placeholder="0300 1234567"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Email (Optional)
              </label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-900"
                placeholder="ali@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">
              Street Address *
            </label>
            <input
              type="text"
              required
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-900"
              placeholder="House 12, Street 4, Phase 6"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-700 mb-1.5">
              City *
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-900"
              placeholder="Lahore / Karachi / Islamabad"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-neutral-950 text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-neutral-800 disabled:opacity-60"
          >
            {loading
              ? 'Placing Order...'
              : `Place Order — Rs. ${totalAmount.toLocaleString()} (COD)`}
          </button>
        </form>

        <div className="lg:col-span-5 bg-neutral-50 border border-neutral-200 p-6 h-fit space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-800">
            Order Summary
          </h2>
          <div className="divide-y divide-neutral-200">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="py-3 flex items-center justify-between text-sm"
              >
                <div>
                  <p className="font-medium text-neutral-900">{item.name}</p>
                  <p className="text-xs text-neutral-500">
                    Size {item.size} &times; {item.quantity}
                  </p>
                </div>
                <span className="font-medium">
                  Rs. {(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-200 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Delivery</span>
              <span>{shippingFee === 0 ? 'FREE' : `Rs. ${shippingFee}`}</span>
            </div>
            <div className="flex justify-between font-semibold text-base text-neutral-900 pt-2 border-t border-neutral-200">
              <span>Total</span>
              <span>Rs. {totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
