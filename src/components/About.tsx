"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Shield } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#FCFCFC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Premium Title & Subtitle */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden mb-8 shadow-xl">
              <Image
                src="/about.png"
                alt="About Bella Snatched"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-center gap-2 text-[#D4AF37]">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Our Heritage & Mission</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900 leading-tight">
              Sculpting Confidence, <br />
              Celebrating <span className="italic font-normal text-[#D4AF37]">Real Curves</span>
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed font-light">
              At Bella Snatched, we believe shapewear should never be about hiding who you are. It’s about celebrating your body and enhancing your natural beauty. We design luxury shapewear that combines invisible, second-skin support with absolute comfort.
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed font-light">
              Every curve is designed to empower, and every fabric blend is engineered to feel as comfortable at midnight as it did at morning. Welcome to confidence, redefined.
            </p>
          </div>

          {/* Right Column: Values Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-[#F5F5F3] rounded-2xl border border-neutral-100 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#D4AF37] shadow-sm">
                <Heart className="h-5 w-5 fill-[#D4AF37]/10" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-neutral-900">Empowering Confidence</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Designed to smooth, shape, and lift, allowing you to walk into any room feeling absolutely self-assured and glowing.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-[#F5F5F3] rounded-2xl border border-neutral-100 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#D4AF37] shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-neutral-900">Luxury Comfort Fit</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Super soft fabric blends that hug your contours like a second skin. Zero constraint, maximum flexibility.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 bg-[#F5F5F3] rounded-2xl border border-neutral-100 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#D4AF37] shadow-sm">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-neutral-900">Invisible Under Clothing</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Seamless borders and ultra-thin stitching keep your shapewear hidden under the tightest, most elegant dresses.
              </p>
            </motion.div>

            <div className="p-8 bg-black text-white rounded-2xl space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Personalized Fit</span>
                <h3 className="font-serif text-lg font-semibold mt-1">Need help finding your perfect size?</h3>
              </div>
              <a
                href="https://wa.me/919310345873?text=Hello%20Bella%20Snatched%2C%20I%27d%20like%20to%20get%20a%20free%20sizing%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-white transition"
              >
                <span>Free Consult &rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
