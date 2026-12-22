'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'MIRSAN • New Season Bottoms',
    title: 'Tailored for Modern Living.',
    subtitle:
      'Precision-cut relaxed trousers and slim-fit dress pants crafted in timeless neutral shades.',
    image: '/images/banner-hero.jpg',
    ctaText: 'Shop All Bottoms',
    ctaHref: '/shop',
    secondaryText: 'Explore Dress Pants',
    secondaryHref: '/shop?category=dress-pants',
  },
  {
    id: 2,
    eyebrow: 'Smart Casual • Breathable Linen-Cotton',
    title: 'Relaxed Tailored Trousers.',
    subtitle:
      'Effortless drape with elasticated comfort. Designed for all-day movement from studio to evening.',
    image: '/images/trouser-white.png',
    ctaText: 'Shop Trousers',
    ctaHref: '/shop?category=trousers',
    secondaryText: 'Our Story',
    secondaryHref: '/about',
  },
  {
    id: 3,
    eyebrow: 'Formal & Boardroom • Wrinkle-Resistant',
    title: 'Slim-Fit Dress Pants.',
    subtitle:
      'Structured waistbands and crisp front creases in Deep Steel Blue, Slate Grey, and Dark Charcoal.',
    image: '/images/dress-steel-blue.png',
    ctaText: 'Shop Dress Pants',
    ctaHref: '/shop?category=dress-pants',
    secondaryText: 'Contact Us',
    secondaryHref: '/contact',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  return (
    <section className="relative h-[78vh] min-h-[520px] max-h-[780px] w-full overflow-hidden bg-neutral-900">
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            idx === current
              ? 'opacity-100 scale-100 z-10'
              : 'opacity-0 scale-105 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
          <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <p className="text-xs tracking-[0.28em] uppercase text-neutral-300 mb-3">
              {slide.eyebrow}
            </p>
            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white max-w-2xl leading-[1.05]">
              {slide.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-neutral-200 max-w-lg leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-neutral-950 text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-200 transition-all duration-300"
              >
                {slide.ctaText}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={slide.secondaryHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/80 text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-white/15 transition-all duration-300"
              >
                {slide.secondaryText}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-black/40 hover:bg-black/70 text-white rounded-full transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-black/40 hover:bg-black/70 text-white rounded-full transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === current ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
