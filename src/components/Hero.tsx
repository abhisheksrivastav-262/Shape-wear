"use client";

import { motion } from "framer-motion";
import { MessageSquare, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#F5F5F3] overflow-hidden pt-20">
      {/* Background soft textures */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F4E8C1] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E0D5C1] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 lg:py-20">
          {/* Text Content */}
          <div className="lg:col-span-6 text-left space-y-6 sm:space-y-8 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full border border-black/10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-800">
                Premium Luxury Collection
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-neutral-900 leading-[1.15]"
            >
              Feel Confident. <br />
              <span className="italic font-normal text-[#D4AF37]">Feel Beautiful.</span> <br />
              Shape Your Style.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-sm sm:text-base text-neutral-600 max-w-lg leading-relaxed font-light"
            >
              Premium Shapewear Designed For Everyday Confidence. Seamless, breathable fabrics crafted to contour, lift, and flatter every unique body shape.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="#products"
                className="px-8 py-4 bg-black hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-md group"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/919310345873?text=Hello%20Bella%20Snatched%2C%20I%20want%20to%20order%20premium%20shapewear.%20Please%20guide%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white border border-neutral-300 hover:border-black text-black text-xs font-bold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-sm"
              >
                <MessageSquare className="h-4 w-4 text-[#25D366] fill-[#25D366] stroke-white" />
                <span>WhatsApp Us</span>
              </a>
            </motion.div>

            {/* Micro details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-neutral-200"
            >
              <div>
                <span className="block font-serif text-2xl font-semibold text-neutral-900">0%</span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Visible Lines</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-semibold text-neutral-900">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Breathable</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-semibold text-neutral-900">10k+</span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-medium">Happy Women</span>
              </div>
            </motion.div>
          </div>

          {/* Lifestyle Image Panel */}
          <div className="lg:col-span-6 relative order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-[450px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white flex justify-center bg-white"
            >
              <Image
                src="/hero.png"
                alt="Bella Snatched Premium Luxury Shapewear"
                width={800}
                height={1000}
                priority
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 450px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

              {/* Float info tag */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-xl p-4 border border-white/50 shadow-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">Featured Silhouette</span>
                  <span className="font-serif text-sm font-semibold text-neutral-900">Signature Shaping Bodysuit</span>
                </div>
                <span className="text-xs font-bold text-neutral-900 bg-neutral-100 py-1 px-2.5 rounded-full border border-neutral-200">
                  ₹2,499
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
