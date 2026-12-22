'use client';

import { useEffect, useState } from 'react';
import { Trash2, Plus, LogOut, Package, ShoppingCart, Mail, Eye } from 'lucide-react';
import { CartEvent, ContactMessage, Order, Product, ProductCategory } from '@/lib/types';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'messages' | 'cart'>('products');

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [cartEvents, setCartEvents] = useState<CartEvent[]>([]);
  const [loading, setLoading] = useState(false);

  // New Product Form
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('trousers');
  const [color, setColor] = useState('');
  const [price, setPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [sizes, setSizes] = useState('S, M, L, XL, XXL');
  const [imageUrl, setImageUrl] = useState('/images/trouser-white.png');
  const [description, setDescription] = useState('');
  const [inStock, setInStock] = useState(true);
  const [formMsg, setFormMsg] = useState('');

  const checkSession = async () => {
    const res = await fetch('/api/admin/session');
    const data = await res.json();
    setAuthenticated(Boolean(data.authenticated));
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [pRes, oRes, mRes, cRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/orders'),
        fetch('/api/contact'),
        fetch('/api/cart-events'),
      ]);
      if (pRes.ok) {
        const pData = await pRes.json();
        setProducts(pData.products || []);
      }
      if (oRes.ok) {
        const oData = await oRes.json();
        setOrders(oData.orders || []);
      }
      if (mRes.ok) {
        const mData = await mRes.json();
        setMessages(mData.messages || []);
      }
      if (cRes.ok) {
        const cData = await cRes.json();
        setCartEvents(cData.events || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadData();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword('');
    } else {
      setLoginError('Incorrect password');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthenticated(false);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg('');

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        category,
        color,
        price: Number(price),
        compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
        sizes: sizes
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        images: [imageUrl.trim() || '/images/trouser-white.png'],
        description,
        inStock,
        featured: true,
      }),
    });

    if (res.ok) {
      setName('');
      setColor('');
      setPrice('');
      setCompareAtPrice('');
      setDescription('');
      setFormMsg('Product added successfully!');
      loadData();
    } else {
      const data = await res.json();
      setFormMsg(data.error || 'Failed to add product');
    }
  };

  const toggleStock = async (product: Product) => {
    await fetch(`/api/products/${product.slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inStock: !product.inStock }),
    });
    loadData();
  };

  const handleDeleteProduct = async (slug: string) => {
    if (!confirm('Delete this product?')) return;
    await fetch(`/api/products/${slug}`, { method: 'DELETE' });
    loadData();
  };

  const handleOrderStatus = async (id: string, status: Order['status']) => {
    await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    loadData();
  };

  const handleMessageStatus = async (id: string, status: ContactMessage['status']) => {
    await fetch('/api/contact', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    loadData();
  };

  if (authenticated === null) {
    return <div className="p-12 text-center text-sm text-neutral-500">Loading...</div>;
  }

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="border border-neutral-200 p-8 bg-white">
          <h1 className="text-xl font-semibold text-neutral-900 mb-1">
            MIRSAN Admin
          </h1>
          <p className="text-xs text-neutral-500 mb-6">
            Sign in to manage products and orders. (Default: mirsan123)
          </p>
          {loginError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs">
              {loginError}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-neutral-900"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-neutral-950 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-6 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">
            MIRSAN Admin Panel
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Add bottoms, manage inventory, and track customer orders.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-300 text-xs font-medium uppercase tracking-wider hover:border-neutral-900"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border ${
            activeTab === 'products'
              ? 'bg-neutral-950 text-white border-neutral-950'
              : 'bg-white text-neutral-700 border-neutral-300'
          }`}
        >
          <Package className="w-4 h-4" /> Products ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border ${
            activeTab === 'orders'
              ? 'bg-neutral-950 text-white border-neutral-950'
              : 'bg-white text-neutral-700 border-neutral-300'
          }`}
        >
          <ShoppingCart className="w-4 h-4" /> Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border ${
            activeTab === 'messages'
              ? 'bg-neutral-950 text-white border-neutral-950'
              : 'bg-white text-neutral-700 border-neutral-300'
          }`}
        >
          <Mail className="w-4 h-4" /> Messages ({messages.length})
        </button>
        <button
          onClick={() => setActiveTab('cart')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border ${
            activeTab === 'cart'
              ? 'bg-neutral-950 text-white border-neutral-950'
              : 'bg-white text-neutral-700 border-neutral-300'
          }`}
        >
          <Eye className="w-4 h-4" /> Cart Activity ({cartEvents.length})
        </button>
      </div>

      {activeTab === 'products' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Add Product Form */}
          <form
            onSubmit={handleCreateProduct}
            className="lg:col-span-4 border border-neutral-200 p-6 bg-neutral-50 h-fit space-y-4"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add New Product
            </h2>
            {formMsg && (
              <div className="p-2.5 bg-white border border-neutral-300 text-xs text-neutral-800">
                {formMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                placeholder="Relaxed Tailored Pants - Olive"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="trousers">Trousers</option>
                  <option value="dress-pants">Dress Pants</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Color *
                </label>
                <input
                  type="text"
                  required
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                  placeholder="Olive / Charcoal"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Price (Rs.) *
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                  placeholder="3495"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Compare At (Rs.)
                </label>
                <input
                  type="number"
                  value={compareAtPrice}
                  onChange={(e) => setCompareAtPrice(e.target.value)}
                  className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                  placeholder="5990"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Sizes (comma separated)
              </label>
              <input
                type="text"
                value={sizes}
                onChange={(e) => setSizes(e.target.value)}
                className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                placeholder="/images/trouser-white.png or https://..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-neutral-300 bg-white px-3 py-2 text-sm"
                placeholder="Fabric, fit, and styling details..."
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-neutral-700">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
              />
              In Stock
            </label>

            <button
              type="submit"
              className="w-full py-3 bg-neutral-950 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800"
            >
              Add Product
            </button>
          </form>

          {/* Product List */}
          <div className="lg:col-span-8">
            {loading ? (
              <p className="text-sm text-neutral-500">Loading products...</p>
            ) : (
              <div className="border border-neutral-200 divide-y divide-neutral-200">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 flex items-center justify-between gap-4 bg-white"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={p.images[0] || '/images/trouser-white.png'}
                        alt={p.name}
                        className="w-14 h-16 object-cover bg-neutral-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-neutral-900 truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {p.category} &bull; {p.color} &bull; Rs.{' '}
                          {p.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={() => toggleStock(p)}
                        className={`px-3 py-1 text-[11px] font-medium uppercase tracking-wider border ${
                          p.inStock
                            ? 'border-emerald-600 text-emerald-700 bg-emerald-50'
                            : 'border-neutral-300 text-neutral-500 bg-neutral-100'
                        }`}
                      >
                        {p.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.slug)}
                        className="p-2 text-neutral-400 hover:text-red-600"
                        aria-label="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : activeTab === 'orders' ? (
        <div className="border border-neutral-200 divide-y divide-neutral-200">
          {orders.length === 0 ? (
            <div className="p-12 text-center text-sm text-neutral-500">
              No orders placed yet.
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-5 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-neutral-900">
                      {order.id}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-neutral-800">
                    {order.customerName} &bull; {order.customerPhone} &bull;{' '}
                    {order.city}
                  </p>
                  <p className="text-xs text-neutral-500">{order.shippingAddress}</p>
                  <p className="text-xs text-neutral-600 pt-1">
                    {order.items
                      .map((i) => `${i.name} (${i.size}) x${i.quantity}`)
                      .join(', ')}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-neutral-900">
                    Rs. {order.totalAmount.toLocaleString()}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleOrderStatus(order.id, e.target.value as Order['status'])
                    }
                    className="border border-neutral-300 px-3 py-1.5 text-xs uppercase tracking-wider bg-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      ) : activeTab === 'messages' ? (
        <div className="border border-neutral-200 divide-y divide-neutral-200">
          {messages.length === 0 ? (
            <div className="p-12 text-center text-sm text-neutral-500">
              No contact messages yet.
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="p-5 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-neutral-900">
                      {msg.id}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-neutral-900">
                    {msg.name} &bull; {msg.email} {msg.phone ? `• ${msg.phone}` : ''}
                  </p>
                  <p className="text-xs font-semibold text-neutral-700">
                    Subject: {msg.subject}
                  </p>
                  <p className="text-sm text-neutral-600 pt-1">{msg.message}</p>
                </div>

                <select
                  value={msg.status}
                  onChange={(e) =>
                    handleMessageStatus(msg.id, e.target.value as ContactMessage['status'])
                  }
                  className="border border-neutral-300 px-3 py-1.5 text-xs uppercase tracking-wider bg-white h-fit"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="border border-neutral-200 divide-y divide-neutral-200">
          {cartEvents.length === 0 ? (
            <div className="p-12 text-center text-sm text-neutral-500">
              No cart activity recorded yet.
            </div>
          ) : (
            cartEvents.map((evt) => (
              <div
                key={evt.id}
                className="p-4 bg-white flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    {evt.productName}
                  </p>
                  <p className="text-xs text-neutral-500">
                    Size: {evt.size} &bull; Color: {evt.color} &bull; Qty: {evt.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-neutral-900">
                    Rs. {evt.price.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    {new Date(evt.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
