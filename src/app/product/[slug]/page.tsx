import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/db';
import ProductDetailClient from '@/components/ProductDetailClient';

export const instant = false;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-xs text-neutral-500 mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>&rsaquo;</span>
        <Link href="/shop" className="hover:text-black">
          Bottoms
        </Link>
        <span>&rsaquo;</span>
        <span className="text-neutral-900">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />
    </div>
  );
}
