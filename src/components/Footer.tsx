import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
          {/* Logo and Tagline */}
          <div className="md:col-span-5 space-y-6">
            <a href="#" className="flex items-center gap-1.5">
              <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white">
                BELLA
              </span>
              <span className="font-serif text-2xl font-light tracking-[0.2em] text-[#D4AF37]">
                SNATCHED
              </span>
            </a>
            <p className="text-xs text-neutral-400 leading-relaxed font-light max-w-sm">
              Bella Snatched is India&apos;s leading premium shapewear label. Dedicated to bringing high-compression, invisible support and complete body confidence to modern women. Comfort meets elegance.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/bellasnatched"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-neutral-900 hover:bg-[#D4AF37] hover:text-black rounded-full transition duration-300"
                aria-label="Instagram"
              >
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-neutral-900 hover:bg-[#D4AF37] hover:text-black rounded-full transition duration-300"
                aria-label="Facebook"
              >
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V1h-3c-3 0-5 2-5 5v2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Navigation</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#products" className="text-xs text-neutral-400 hover:text-white transition">
                  Shapewear Collection
                </a>
              </li>
              <li>
                <a href="#before-after" className="text-xs text-neutral-400 hover:text-white transition">
                  Before &amp; After Results
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="text-xs text-neutral-400 hover:text-white transition">
                  Why Bella Snatched
                </a>
              </li>
              <li>
                <a href="#about" className="text-xs text-neutral-400 hover:text-white transition">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#faq" className="text-xs text-neutral-400 hover:text-white transition">
                  Sizing &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Policy */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Customer Care</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#privacy" className="text-xs text-neutral-400 hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-xs text-neutral-400 hover:text-white transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#contact" className="text-xs text-neutral-400 hover:text-white transition">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Brand verification stamp */}
          <div className="md:col-span-2 flex flex-col justify-between items-start">
            <div className="bg-[#151515] border border-neutral-800 p-4 rounded-xl space-y-2.5">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-[10px] uppercase font-bold tracking-wider">100% Genuine</span>
              </div>
              <p className="text-[10px] text-neutral-400 leading-normal font-light">
                Handcrafted shapewear built with medical-grade premium compression fabric.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright and Metadata */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-[11px] text-neutral-500 font-light">
            &copy; {new Date().getFullYear()} Bella Snatched. All rights reserved. Registered address: New Delhi, India.
          </p>
          <p className="text-[11px] text-neutral-500 font-light flex items-center gap-1.5">
            Designed for <a href="https://livico.in" target="_blank" rel="noopener noreferrer" className="hover:text-white underline">livico.in</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
