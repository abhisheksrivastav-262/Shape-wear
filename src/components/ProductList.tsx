"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import OrderModal from "./OrderModal";
import { motion } from "framer-motion";

const products = [
  {
    id: "product-1",
    name: "Body Shaper",
    image: "/new.png",
    tag: "Best Seller",
    price: 499,
  },
  {
    id: "product-2",
    name: "Body Shaper",
    image: "/new2.png",
    tag: "High Compression",
    price: 499,
  },
  {
    id: "product-3",
    name: "Body Shaper",
    image: "/new3.png",
    tag: "Daily Wear",
    price: 499,
  },
  {
    id: "product-4",
    name: "Body Shaper",
    image: "/new4.png",
    tag: "Natural Lift",
    price: 499,
  },
  {
    id: "product-5",
    name: "Body Shaper",
    image: "/new5.png",
    tag: "Trending",
    price: 499,
  },
  {
    id: "product-6",
    name: "Body Shaper",
    image: "/new6.png",
    tag: "New Arrival",
    price: 499,
  },
  {
    id: "product-7",
    name: "Snatched Body Suit – Body Shaper (Beige)",
    image: "/a.png",
    tag: "Premium",
    price: 999,
  },
  {
    id: "product-8",
    name: "Snatched Body Suit – Body Shaper (Black)",
    image: "/a1.png",
    tag: "Premium",
    price: 999,
  },
];

export default function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  return (
    <section id="products" className="py-24 bg-[#FCFCFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Premium Catalog</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900">
              The Signature <span className="italic font-normal text-[#D4AF37]">Bella Collection</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-light">
              Choose from our 5 premium body-sculpting essentials. Click &quot;Shop Now&quot; to customize and submit your order directly through WhatsApp.
            </p>
          </div>
          <div className="hidden md:block">
            <a
              href="https://wa.me/919310345873?text=Hello%20Bella%20Snatched%2C%20I%20would%20like%20to%20see%20your%20entire%20product%20catalog."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-widest text-black hover:text-[#D4AF37] transition-colors border-b border-black hover:border-[#D4AF37] pb-1"
            >
              Ask For Size Support &rarr;
            </a>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Product Image Wrapper */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#F5F5F3]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain object-center group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Tag */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-neutral-100 py-1 px-3 rounded-full shadow-sm">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-800">
                    {product.tag}
                  </span>
                </div>
              </div>

              {/* Product Description details */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div className="space-y-2 mb-6">
                  <h3 className="font-serif text-xl font-bold text-neutral-900">
                    Product Name: {product.name}
                  </h3>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="font-serif text-lg font-semibold text-neutral-900">
                      Price: ₹{product.price}/-
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed min-h-[36px]">
                    Cash on Delivery Available
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProduct(product.name)}
                  className="w-full bg-black hover:bg-[#D4AF37] hover:text-black text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 group cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Shop Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Size Chart Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 w-full max-w-5xl mx-auto flex flex-col items-center border-t border-neutral-100 pt-16"
        >
          <div className="space-y-4 text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Size Guide</span>
            <h3 className="font-serif text-3xl font-light tracking-wide text-neutral-900">
              Find Your <span className="italic font-normal text-[#D4AF37]">Perfect Fit</span>
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 font-light max-w-xl mx-auto">
              Please refer to our size chart below to ensure the best fit before placing your order.
            </p>
          </div>
          <div className="relative w-full aspect-[3/4] sm:aspect-square md:aspect-[16/9] lg:aspect-[2/1] rounded-2xl overflow-hidden bg-white shadow-md border border-neutral-100 p-2 sm:p-4">
            <Image 
              src="/s.png" 
              alt="Size Chart Guide" 
              fill 
              className="object-contain" 
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1024px" 
            />
          </div>
        </motion.div>
      </div>

      {/* Render Modal */}
      {selectedProduct && (
        <OrderModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          productName={selectedProduct}
        />
      )}
    </section>
  );
}
