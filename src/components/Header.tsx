"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Collection", href: "#products" },
  { name: "Before & After", href: "#before-after" },
  { name: "Why Us", href: "#why-choose-us" },
  { name: "Fabric Tech", href: "#features" },
  { name: "About", href: "#about" },
  { name: "Reviews", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-neutral-100 shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1.5 group">
            <span className="font-serif text-2xl font-bold tracking-[0.2em] text-black group-hover:text-[#D4AF37] transition-colors duration-300">
              BELLA
            </span>
            <span className="font-serif text-2xl font-light tracking-[0.2em] text-[#D4AF37] group-hover:text-black transition-colors duration-300">
              SNATCHED
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-widest text-neutral-600 hover:text-black transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="https://wa.me/919310345873"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-black hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-sm"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>WhatsApp Order</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-black hover:text-[#D4AF37] transition-colors"
            aria-label="Open mobile menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Drawer Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Drawer Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-neutral-100 pb-5 mb-8">
                  <span className="font-serif text-xl font-bold tracking-widest">
                    BELLA <span className="text-[#D4AF37] font-light">SNATCHED</span>
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-neutral-500 hover:text-black transition"
                    aria-label="Close mobile menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {/* Drawer Navigation Links */}
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm font-semibold uppercase tracking-widest text-neutral-800 hover:text-[#D4AF37] transition-colors py-1"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer CTA */}
              <div className="border-t border-neutral-100 pt-6 space-y-4">
                <a
                  href="https://wa.me/919310345873"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 bg-black hover:bg-[#D4AF37] hover:text-black text-white text-center text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition duration-300"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Order</span>
                </a>
                <p className="text-[10px] text-center text-neutral-400">
                  Customer Assistance: +91 9310345873
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
