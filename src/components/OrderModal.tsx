"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export default function OrderModal({ isOpen, onClose, productName }: OrderModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("I would like to order this premium shapewear. Please assist me with my size.");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      alert("Please fill in all required fields.");
      return;
    }

    const whatsAppText = `Hello Bella Snatched,

I would like to order:

Product: ${productName}
Quantity: ${quantity}

Customer Name: ${name}
Phone: ${phone}
${email ? `Email: ${email}\n` : ""}Address: ${address}

Message: ${message}

Please contact me regarding this order.`;

    const encodedText = encodeURIComponent(whatsAppText);
    const whatsAppUrl = `https://wa.me/919310345873?text=${encodedText}`;
    window.open(whatsAppUrl, "_blank");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl z-10 border border-neutral-100"
          >
            {/* Header */}
            <div className="bg-black text-white p-6 relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#D4AF37] h-6 w-6" />
                <div>
                  <h3 className="font-serif text-xl font-semibold tracking-wide">Place Your Order</h3>
                  <p className="text-xs text-neutral-300">Complete details to order via WhatsApp</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-neutral-400 hover:text-white transition-colors duration-200"
                aria-label="Close modal"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                  Selected Premium Product
                </label>
                <input
                  type="text"
                  readOnly
                  value={productName}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-lg py-2.5 px-3.5 text-neutral-700 font-medium focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-neutral-300 rounded-lg py-2 px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-neutral-300 rounded-lg py-2 px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                  Email Address <span className="text-neutral-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-lg py-2 px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                />
              </div>

              <div className="grid grid-cols-3 gap-4 items-end">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                    Quantity
                  </label>
                  <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 bg-neutral-50 hover:bg-neutral-100 text-neutral-600 transition"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-semibold text-sm text-neutral-900">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 bg-neutral-50 hover:bg-neutral-100 text-neutral-600 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right pb-1">
                  <span className="text-xs text-neutral-400 block font-medium">Quick order option</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                  Shipping Address *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Complete home or delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-lg py-2 px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition resize-none"
                />
              </div>

              <div className="mt-6 mb-4">
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                  Size Guide
                </label>
                <div className="relative w-full aspect-[4/3] sm:aspect-video rounded-lg overflow-hidden border border-neutral-200">
                  <Image 
                    src="/s.png" 
                    alt="Size Chart" 
                    fill 
                    className="object-contain bg-neutral-50" 
                    sizes="(max-width: 640px) 100vw, 500px" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                  Special Notes / Size Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="Ask for size help or leave notes..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-lg py-2 px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black hover:bg-[#D4AF37] hover:text-black text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-md group mt-6"
              >
                <span>Submit Order via WhatsApp</span>
                <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[11px] text-center text-neutral-400 mt-2">
                Order submission redirects to WhatsApp. Your privacy is fully protected.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
