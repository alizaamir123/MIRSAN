import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck, Sparkles, Truck, Star } from 'lucide-react';
import { getProducts } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import HeroSlider from '@/components/HeroSlider';

export const instant = false;

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 8);

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Trust Bar */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-neutral-700">
          <div className="flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-neutral-900" />
            <span>Cash on Delivery</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Truck className="w-4 h-4 text-neutral-900" />
            <span>Free Delivery Over Rs. 3,990</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-neutral-900" />
            <span>30-Day Easy Exchange</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-neutral-900" />
            <span>Tailored Fit Guarantee</span>
          </div>
        </div>
      </section>

      {/* Category Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-[11px] tracking-[0.25em] uppercase text-neutral-500">
            Shop by Silhouette
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-neutral-900 mt-1">
            Two Signatures, Endless Versatility
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/shop?category=trousers"
            className="group relative aspect-[16/10] overflow-hidden bg-neutral-100 block"
          >
            <img
              src="/images/trouser-white.png"
              alt="Relaxed Tailored Trousers"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-[11px] tracking-[0.2em] uppercase text-neutral-200">
                Smart Casual
              </p>
              <h3 className="font-serif-display text-3xl font-medium mt-1">
                Relaxed Tailored Trousers
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase mt-3 border-b border-white pb-0.5 group-hover:gap-2.5 transition-all">
                Explore Trousers <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          <Link
            href="/shop?category=dress-pants"
            className="group relative aspect-[16/10] overflow-hidden bg-neutral-100 block"
          >
            <img
              src="/images/dress-steel-blue.png"
              alt="Slim-Fit Dress Pants"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-[11px] tracking-[0.2em] uppercase text-neutral-200">
                Formal &amp; Office
              </p>
              <h3 className="font-serif-display text-3xl font-medium mt-1">
                Slim-Fit Dress Pants
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase mt-3 border-b border-white pb-0.5 group-hover:gap-2.5 transition-all">
                Explore Dress Pants <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-neutral-500">
              Curated Selection
            </p>
            <h2 className="font-serif-display text-3xl font-semibold text-neutral-900 mt-1">
              Featured Bottoms
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-medium tracking-[0.15em] uppercase text-neutral-900 hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Craftsmanship Banner */}
      <section className="bg-neutral-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400">
              The MIRSAN Philosophy
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-medium leading-tight">
              Tailored Exclusively for Bottoms.
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              We don&apos;t dilute our focus across dozens of categories. Every
              stitch, waistband, and fabric blend at MIRSAN is engineered
              specifically for trousers and dress pants that hold their shape
              from morning meetings to late dinners.
            </p>
            <div className="pt-2 flex gap-4">
              <Link
                href="/about"
                className="px-7 py-3.5 bg-white text-neutral-950 text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-200 transition-colors"
              >
                Read Our Story
              </Link>
              <Link
                href="/contact"
                className="px-7 py-3.5 border border-neutral-600 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:border-white transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-900 p-6 border border-neutral-800">
              <p className="font-serif-display text-3xl font-semibold text-white">100%</p>
              <p className="text-xs text-neutral-400 mt-1">Breathable Cotton &amp; Suiting Blends</p>
            </div>
            <div className="bg-neutral-900 p-6 border border-neutral-800">
              <p className="font-serif-display text-3xl font-semibold text-white">30 Days</p>
              <p className="text-xs text-neutral-400 mt-1">Hassle-Free Size Exchange</p>
            </div>
            <div className="bg-neutral-900 p-6 border border-neutral-800">
              <p className="font-serif-display text-3xl font-semibold text-white">COD</p>
              <p className="text-xs text-neutral-400 mt-1">Cash on Delivery Nationwide</p>
            </div>
            <div className="bg-neutral-900 p-6 border border-neutral-800">
              <p className="font-serif-display text-3xl font-semibold text-white">4.9/5</p>
              <p className="text-xs text-neutral-400 mt-1">Verified Customer Fit Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[11px] tracking-[0.25em] uppercase text-neutral-500">
            Client Feedback
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-neutral-900 mt-1">
            Worn &amp; Loved Across Pakistan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Hamza Tariq',
              city: 'Lahore',
              text: 'The Relaxed Tailored Pants in White have an incredible drape. Lightweight enough for summer and sharp enough for client meetings.',
            },
            {
              name: 'Saad Ahmed',
              city: 'Karachi',
              text: 'Finally found slim-fit dress pants that actually fit well without needing alterations. Deep Steel Blue looks super premium.',
            },
            {
              name: 'Bilal Raza',
              city: 'Islamabad',
              text: 'Fast COD delivery and great packaging. Ordered Slate Grey and Dark Charcoal together — both feel like luxury suiting.',
            },
          ].map((review) => (
            <div
              key={review.name}
              className="border border-neutral-200 p-6 bg-white hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex gap-1 text-neutral-900 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-neutral-900" />
                ))}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
                {review.name} &bull; <span className="text-neutral-500 font-normal">{review.city}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
