/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | React.Key;
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  // Utility to format price in PKR
  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('PKR', 'Rs.');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group flex flex-col items-center justify-start cursor-pointer w-full text-center"
      onClick={onClick}
      id={`product-card-${product.id}`}
    >
      {/* High Fashion Image Frame */}
      <div className="w-full aspect-[3/4] overflow-hidden bg-[#FAF6F0] mb-5 relative">
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transform group-hover:scale-[1.04] transition-transform duration-[1.2s] cubic-bezier(0.16, 1, 0.3, 1)"
          loading="lazy"
        />
        
        {/* Subtle royal overlay on hover */}
        <div className="absolute inset-0 bg-[#C5A880]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Quick View hint */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#FDFDFD]/90 backdrop-blur-sm py-2 px-5 border border-[#C5A880]/25 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1C1C1C]">
            Quick View
          </p>
        </div>
      </div>

      {/* Info Content Centered right underneath */}
      <div className="px-1 flex flex-col items-center space-y-1.5 w-full">
        {/* Subtle Category */}
        <span className="font-sans text-[8.5px] tracking-[0.25em] uppercase text-[#C5A880] font-semibold">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="font-serif text-[13px] md:text-[14px] text-[#1C1C1C] group-hover:text-[#C5A880] transition-colors duration-300 font-normal leading-snug tracking-normal max-w-[90%] truncate">
          {product.title}
        </h3>

        {/* Pricing */}
        <span className="font-sans text-[11px] md:text-[12px] text-gray-500 tracking-wider">
          {formatPKR(product.price)}
        </span>
      </div>
    </motion.div>
  );
}
