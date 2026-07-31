"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Feather, Sparkles, Zap, Heart, Award } from "lucide-react";

const reasons = [
  {
    title: "Premium Quality",
    description: "Every item goes through rigorous quality control to ensure perfection in shape and build.",
    icon: Award,
  },
  {
    title: "Comfort Fit",
    description: "Engineered to contour your body without causing discomfort, allowing all-day usage.",
    icon: ShieldCheck,
  },
  {
    title: "Breathable Fabric",
    description: "Micro-vented weave that wicks moisture, keeping you dry and fresh under any weather.",
    icon: Feather,
  },
  {
    title: "Body Shaping",
    description: "High-compression panels strategically placed to smooth waistlines and lift glutes naturally.",
    icon: Sparkles,
  },
  {
    title: "Skin Friendly",
    description: "Hypoallergenic, irritation-free fibers suitable for all skin types, even sensitive skin.",
    icon: Heart,
  },
  {
    title: "Fast Delivery",
    description: "Dispatched from New Delhi with express tracking, delivering right to your doorstep.",
    icon: Zap,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-[#F5F5F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Why Bella Snatched</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900">
            Crafted for <span className="italic font-normal text-[#D4AF37]">Everyday Luxury</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
            We source only the finest fabrics and employ state-of-the-art weaving technologies to ensure our shapewear performs flawlessly.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-neutral-50 group-hover:bg-[#D4AF37]/10 flex items-center justify-center text-neutral-900 group-hover:text-[#D4AF37] transition-colors mb-6 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-neutral-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Feature list bar */}
        <div className="mt-16 bg-black text-white p-8 rounded-2xl flex flex-wrap gap-y-4 justify-around items-center text-center">
          <div className="flex items-center gap-2">
            <Check className="text-[#D4AF37] h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Premium Finish</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="text-[#D4AF37] h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Hypoallergenic Fabric</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="text-[#D4AF37] h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Seamless Silhouette</span>
          </div>
        </div>
      </div>
    </section>
  );
}
