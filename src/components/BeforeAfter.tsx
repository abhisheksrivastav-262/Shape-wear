"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, MessageSquare } from "lucide-react";

export default function BeforeAfter() {
  return (
    <section id="before-after" className="py-24 bg-[#F5F5F3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-5 space-y-6 lg:max-w-md">
            <div className="flex items-center gap-2 text-[#D4AF37]">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Real Results</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900 leading-tight">
              Instant Silhouette <br />
              <span className="italic font-normal text-[#D4AF37]">Smoothing Effect</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
              See the transformative power of Bella Snatched. Our premium weave provides target compression that shapes the waistline, lifts the hips, and smooths out contours while remaining completely invisible under clothes.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5" />
                <p className="text-xs text-neutral-600 font-medium">No rolling down or bundling under fabric</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5" />
                <p className="text-xs text-neutral-600 font-medium">Targeted high-compression stomach panel</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5" />
                <p className="text-xs text-neutral-600 font-medium">Ultra-soft design built for all-day comfort</p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="https://wa.me/919310345873?text=Hello%20Bella%20Snatched%2C%20I%20would%20like%20to%20order%20the%20signature%20shapewear%20collection."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-black hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold uppercase tracking-widest rounded-full inline-flex items-center gap-2 transition duration-300 shadow-sm"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Order Signature Styles</span>
              </a>
            </div>
          </div>

          {/* Before & After Image Panel */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[600px] aspect-[1/1] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white bg-white"
            >
              <Image
                src="/before_after_comparison.png"
                alt="Bella Snatched Shapewear Before and After comparison"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 600px"
              />
              {/* Overlaid labels handled in the image itself, but we can add nice overlays for interactive feel */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-6 text-white flex justify-between items-center pointer-events-none">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">Model Demonstration</span>
                  <span className="text-xs font-light">Natural curves highlighted and contoured beautifully</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
