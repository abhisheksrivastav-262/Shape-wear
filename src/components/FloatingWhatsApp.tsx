"use client";

import { MessageSquare, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingWhatsApp() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="p-3 bg-white text-black border border-neutral-200 hover:border-black rounded-full shadow-lg transition duration-300 group cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button */}
      <motion.a
        href="https://wa.me/919310345873?text=Hello%20Bella%20Snatched%2C%20I%20would%20like%20to%20know%20more%20about%20your%20premium%20shapewear%20collection."
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold rounded-full shadow-xl transition-all duration-300 cursor-pointer"
        aria-label="Contact us on WhatsApp"
      >
        <MessageSquare className="h-5 w-5 fill-white" />
        <span className="text-sm tracking-wide hidden md:inline">WhatsApp Support</span>
      </motion.a>
    </div>
  );
}
