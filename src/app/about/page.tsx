import Link from 'next/link';
import { ArrowRight, Check, Layers, Ruler, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-64 sm:h-80 w-full overflow-hidden bg-neutral-950 text-white">
        <img
          src="/images/banner-hero.jpg"
          alt="About MIRSAN"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-center animate-fade-in-up">
          <p className="text-xs tracking-[0.25em] uppercase text-neutral-300 mb-3">
            Our Story
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight">
            Crafted Around <span className="italic">One Focus</span>: Perfect Bottoms.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/5] bg-neutral-100 overflow-hidden group">
          <img
            src="/images/trouser-white.png"
            alt="MIRSAN Tailoring"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            The MIRSAN Standard
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-neutral-900">
            From Relaxed Trousers to Boardroom Dress Pants
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Most brands treat trousers as an afterthought. At MIRSAN, bottoms are
            our entire craft. Every pair is pattern-tested for all-day movement,
            clean silhouettes, and breathable fabrics suited for the local climate.
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Whether you&apos;re dressing for an executive presentation in our
            Slim-Fit Dress Pants or keeping it effortless in our Relaxed Tailored
            Trousers, MIRSAN delivers a custom-tailored feel straight out of the
            box.
          </p>
          <ul className="space-y-3 pt-2 text-sm text-neutral-800">
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-neutral-900" />
              Premium cotton-linen &amp; wrinkle-resistant suiting blends
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-neutral-900" />
              Tailored waistbands &amp; reinforced stitching
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-neutral-900" />
              30-day hassle-free exchange &amp; Cash on Delivery
            </li>
          </ul>
          <div className="pt-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-neutral-950 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-800 transition-colors"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Why Choose MIRSAN
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-neutral-900 mt-1">
              Engineered for Fit &amp; Longevity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-neutral-200 p-8 hover:-translate-y-1 transition-transform duration-300">
              <Ruler className="w-6 h-6 text-neutral-900 mb-4" />
              <h3 className="text-base font-semibold text-neutral-900 mb-2">
                Precision Patterning
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Each size is graded with balanced thigh room and a clean taper so
                you never have to visit a tailor after delivery.
              </p>
            </div>
            <div className="bg-white border border-neutral-200 p-8 hover:-translate-y-1 transition-transform duration-300">
              <Layers className="w-6 h-6 text-neutral-900 mb-4" />
              <h3 className="text-base font-semibold text-neutral-900 mb-2">
                Curated Fabrics
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                We source breathable cotton-linen for relaxed trousers and
                wrinkle-resistant stretch suiting for formal dress pants.
              </p>
            </div>
            <div className="bg-white border border-neutral-200 p-8 hover:-translate-y-1 transition-transform duration-300">
              <ShieldCheck className="w-6 h-6 text-neutral-900 mb-4" />
              <h3 className="text-base font-semibold text-neutral-900 mb-2">
                30-Day Exchange
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Need a different size? Enjoy our 30-day easy exchange policy and
                nationwide Cash on Delivery.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
