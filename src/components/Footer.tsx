import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <img src="/logo.png" alt="MIRSAN" className="h-8 w-auto invert" />
            <span className="text-base font-semibold tracking-[0.22em] text-white">
              MIRSAN
            </span>
          </div>
          <p className="text-xs leading-relaxed text-neutral-400 max-w-xs">
            Tailored bottoms crafted for modern living. Specializing in relaxed
            tailored trousers and slim-fit dress pants in timeless shades.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-white mb-4">
            Shop Bottoms
          </h3>
          <ul className="space-y-2.5 text-xs text-neutral-400">
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">
                All Bottoms
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=trousers"
                className="hover:text-white transition-colors"
              >
                Relaxed Tailored Trousers
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=dress-pants"
                className="hover:text-white transition-colors"
              >
                Slim-Fit Dress Pants
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-white mb-4">
            Customer Care
          </h3>
          <ul className="space-y-2.5 text-xs text-neutral-400">
            <li>Cash on Delivery Nationwide</li>
            <li>30-Day Easy Exchange</li>
            <li>Delivery Rs. 200 (Free over Rs. 3,990)</li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-white transition-colors">
                My Account
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800 py-5 text-center text-[11px] text-neutral-500 tracking-wider">
        &copy; 2026 MIRSAN. All rights reserved.
      </div>
    </footer>
  );
}
