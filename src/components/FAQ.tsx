"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How do I place an order on Bella Snatched?",
    answer: "Since we do not support direct online checkout to ensure sizing accuracy, ordering is done through WhatsApp. Simply browse our collection, click 'Shop Now' on any product, fill in your details in the order form, and click submit. This automatically redirects you to WhatsApp with a pre-filled order draft. We will confirm your order details and sizes there.",
  },
  {
    question: "How do I choose the correct shapewear size?",
    answer: "Sizing is crucial for shapewear effectiveness. We recommend referencing your standard waist/hip measurements. If you are in between sizes, we recommend sizing up for daily comfort or contacting our fit experts directly on WhatsApp (+91 9310345873). We will help you select the exact match.",
  },
  {
    question: "What are your shipping timelines and delivery charges?",
    answer: "All orders are processed and dispatched from New Delhi within 24-48 hours. We offer free express shipping across India. Standard delivery takes 3 to 5 business days depending on your location.",
  },
  {
    question: "What is your return or exchange policy?",
    answer: "For hygiene reasons, we do not accept returns or exchanges on shapewear once opened or worn. However, if you receive a damaged product or have a sizing dispute prior to wearing, please message us on WhatsApp with unboxing footage, and our support team will assist you.",
  },
  {
    question: "Can I wear Bella Snatched shapewear every day?",
    answer: "Yes, absolutely! Our garments are built with ultra-breathable, moisture-wicking fabric blends that are gentle on skin. Start by wearing your shapewear for 3-4 hours daily and gradually increase as your body adapts.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-[#F5F5F3] overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center gap-2 text-[#D4AF37]">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Got Questions?</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900">
            Frequently Asked <span className="italic font-normal text-[#D4AF37]">Information</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-light max-w-lg mx-auto">
            Everything you need to know about our shapewear, WhatsApp ordering process, shipping, and fabric technologies.
          </p>
        </div>

        {/* FAQ Accordion list */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left transition duration-200 hover:bg-neutral-50/50 cursor-pointer"
                >
                  <span className="font-serif text-sm sm:text-base font-semibold text-neutral-950">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-neutral-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-black" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-neutral-500 leading-relaxed font-light border-t border-neutral-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
