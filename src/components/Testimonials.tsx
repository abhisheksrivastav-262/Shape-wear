"use client";

import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

const reviews = [
  {
    name: "Aanya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "I was skeptical, but the Signature Bodysuit is literally magic! It contoured my waist and hid all lines under my bodycon dress. And the fabric is so soft, didn't feel restrictive at all.",
    product: "Shaping Bodysuit",
  },
  {
    name: "Priyanka Sen",
    location: "New Delhi",
    rating: 5,
    text: "The Full Body Shaper is incredible. I wore it for over 10 hours at a wedding and it did not roll down once. Definitely ordering the Waist Trainer next! Ordering via WhatsApp was super fast.",
    product: "Full Body Shaper",
  },
  {
    name: "Rhea Kapoor",
    location: "Bangalore",
    rating: 5,
    text: "Perfect fitting! The Tummy Shaper is my daily go-to now under corporate shirts. It gives a completely flat finish and smooth look. Sizing advice on WhatsApp was very accurate.",
    product: "Tummy Shaper",
  },
  {
    name: "Meera Nair",
    location: "Kochi",
    rating: 5,
    text: "Amazing waist contours! The Waist Trainer provides instant shaping. The steel boning is strong yet flexible. Completely changed my posture as well.",
    product: "Waist Trainer",
  },
  {
    name: "Sneha Reddy",
    location: "Hyderabad",
    rating: 5,
    text: "The Hip Enhancer shorts gave me the perfect lift under my sarees. Very comfortable and skin-friendly fabric. High quality product. Fast shipping!",
    product: "Hip Enhancer",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#FCFCFC] border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Customer Stories</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-neutral-900">
            Loved by <span className="italic font-normal text-[#D4AF37]">Real Women</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-light">
            Read how Bella Snatched has helped thousands of women feel beautiful and walk with extra confidence.
          </p>
        </div>

        {/* Carousel Layout */}
        <div className="relative max-w-3xl mx-auto bg-[#F5F5F3] rounded-[2rem] p-8 sm:p-12 border border-neutral-100 shadow-sm overflow-hidden">
          <div className="absolute top-8 right-8 text-[#D4AF37]/15 pointer-events-none">
            <Quote className="h-24 w-24 fill-current rotate-180" />
          </div>

          <div className="min-h-[220px] flex flex-col justify-between relative z-10">
            {/* Stars */}
            <div className="flex items-center gap-1 text-[#D4AF37] mb-6">
              {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-current" />
              ))}
            </div>

            {/* Review text */}
            <p className="font-serif text-base sm:text-lg lg:text-xl text-neutral-800 leading-relaxed font-light italic mb-8">
              &quot;{reviews[activeIndex].text}&quot;
            </p>

            {/* Author info */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-serif font-bold text-neutral-900 text-sm">
                  {reviews[activeIndex].name}
                </h4>
                <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">
                  {reviews[activeIndex].location} &bull; Verified buyer of {reviews[activeIndex].product}
                </span>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prev}
                  className="p-2.5 bg-white hover:bg-black hover:text-white rounded-full shadow-sm text-neutral-800 transition duration-300 cursor-pointer"
                  aria-label="Previous review"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  className="p-2.5 bg-white hover:bg-black hover:text-white rounded-full shadow-sm text-neutral-800 transition duration-300 cursor-pointer"
                  aria-label="Next review"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
