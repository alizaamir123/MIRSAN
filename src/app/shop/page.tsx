import Link from 'next/link';
import { getProducts } from '@/lib/db';
import ProductCard from '@/components/ProductCard';

export const instant = false;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; search?: string }>;
}) {
  const params = await searchParams;
  const category = params.category || 'all';
  const sort = params.sort || 'latest';
  const search = params.search || '';

  const products = await getProducts({ category, sort, search });

  const categoryTitle =
    category === 'trousers'
      ? 'Relaxed Tailored Trousers'
      : category === 'dress-pants'
      ? 'Slim-Fit Dress Pants'
      : 'All Bottoms';

  return (
    <div>
      {/* Shop Banner */}
      <section className="relative h-56 sm:h-64 w-full overflow-hidden bg-neutral-900">
        <img
          src="/images/banner-hero.jpg"
          alt={categoryTitle}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-300">
            MIRSAN Collection
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-medium text-white mt-1">
            {categoryTitle}
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Filters & Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href="/shop"
            className={`px-4 py-2 text-xs tracking-[0.14em] uppercase border transition-colors ${
              category === 'all'
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'
            }`}
          >
            All Bottoms
          </Link>
          <Link
            href="/shop?category=trousers"
            className={`px-4 py-2 text-xs tracking-[0.14em] uppercase border transition-colors ${
              category === 'trousers'
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'
            }`}
          >
            Trousers
          </Link>
          <Link
            href="/shop?category=dress-pants"
            className={`px-4 py-2 text-xs tracking-[0.14em] uppercase border transition-colors ${
              category === 'dress-pants'
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900'
            }`}
          >
            Dress Pants
          </Link>
        </div>

        <div className="flex items-center gap-3 text-xs text-neutral-600">
          <span>Showing {products.length} results</span>
          <span className="text-neutral-300">|</span>
          <div className="flex items-center gap-2">
            <Link
              href={`/shop?category=${category}&sort=latest`}
              className={sort === 'latest' ? 'font-semibold text-black underline' : 'hover:text-black'}
            >
              Latest
            </Link>
            <Link
              href={`/shop?category=${category}&sort=price-asc`}
              className={sort === 'price-asc' ? 'font-semibold text-black underline' : 'hover:text-black'}
            >
              Price: Low-High
            </Link>
            <Link
              href={`/shop?category=${category}&sort=price-desc`}
              className={sort === 'price-desc' ? 'font-semibold text-black underline' : 'hover:text-black'}
            >
              Price: High-Low
            </Link>
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center text-neutral-500 text-sm">
          No products found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
