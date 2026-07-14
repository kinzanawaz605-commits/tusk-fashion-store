/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="relative w-full bg-[#FDFDFD] py-20 md:py-32 flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Decorative fine borders for imperial feel */}
      <div className="absolute top-8 left-8 right-8 bottom-8 border border-gray-50 pointer-events-none" />
      <div className="absolute top-12 left-12 right-12 bottom-12 border border-[#FAF6F0]/60 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8 md:space-y-10">
        {/* Subtle royal monogram or sub-tagline */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center space-y-3"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#C5A880] mb-1" />
          <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#C5A880] font-medium">
            Mughal Heritage • Contemporary Modesty
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1C1C1C] leading-tight md:leading-[1.15] font-light max-w-3xl mx-auto tracking-normal"
          id="hero-main-title"
        >
          Aesthetic Wear Crafted <br className="hidden md:inline" />
          for <span className="italic font-normal text-[#C5A880]">Every Generation.</span>
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="w-16 h-[1px] bg-[#C5A880] mx-auto"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-sans text-gray-500 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto tracking-[0.08em] font-light"
          id="hero-subtitle"
        >
          Experience the timeless art of premium Pakistani craftsmanship. Made with faithfulness to tradition, tailored beautifully for couples. Each thread weaves a legacy of royal heritage.
        </motion.p>

        {/* Explore link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="pt-6"
        >
          <button
            onClick={onExploreClick}
            className="group inline-flex flex-col items-center focus:outline-none cursor-pointer"
            id="hero-explore-btn"
          >
            <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#1C1C1C] group-hover:text-[#C5A880] transition-colors duration-300">
              Explore Collection
            </span>
            <span className="mt-2 w-12 h-[1px] bg-black/30 group-hover:bg-[#C5A880] group-hover:w-20 transition-all duration-300" />
          </button>
        </motion.div>
      </div>

      {/* Elegant side elements in corner borders */}
      <div className="absolute top-8 left-8 text-[9px] font-serif text-gray-300 tracking-wider hidden md:block">EST. 1998</div>
      <div className="absolute top-8 right-8 text-[9px] font-serif text-gray-300 tracking-wider hidden md:block">COUTURE</div>
      <div className="absolute bottom-8 left-8 text-[9px] font-serif text-gray-300 tracking-wider hidden md:block">LAHORE</div>
      <div className="absolute bottom-8 right-8 text-[9px] font-serif text-gray-300 tracking-wider hidden md:block">PAKISTAN</div>
    </section>
  );
}
