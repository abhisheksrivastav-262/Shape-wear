"use client";

import { motion } from "framer-motion";
import { Sparkles, Layers, Sliders, Wind, RefreshCw, Smile } from "lucide-react";

const features = [
  {
    title: "Premium Fabric",
    description: "Woven using luxurious double-layer elastane nylon blends for high durability.",
    icon: Layers,
  },
  {
    title: "Body Fit",
    description: "Anatomically mapped panels that custom-contour waistlines, hips, and core structures.",
    icon: Sliders,
  },
  {
    title: "Soft Material",
    description: "Satin-smooth feel against the skin, designed to eliminate chaffing or irritation.",
    icon: Smile,
  },
  {
    title: "Comfortable Wear",
    description: "Lightweight and flexible enough to wear under formal suits, dresses, or casual outfits.",
    icon: Sparkles,
  },
  {
    title: "Easy Wash",
    description: "Colorfast, quick-drying materials that maintain compression force even after repeated machine washes.",
    icon: RefreshCw,
  },
  {
    title: "Perfect Fitting",
    description: "Precision-engineered patterns ensure no rolling down, no sliding, and zero slipping.",
    icon: Wind,
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-24 bg-[#FCFCFC] border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Scientific Design</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900">
            Engineered for <span className="italic font-normal text-[#D4AF37]">True Performance</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">
            Our premium shapewear is built with technical fabrics that sculpt without sacrificing breathability. Feel the difference of high-compression, lightweight support.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-5 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#F5F5F3] group-hover:bg-black group-hover:text-white flex items-center justify-center text-neutral-800 transition-colors duration-300 shadow-sm border border-neutral-100">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-serif text-lg font-semibold text-neutral-900 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
