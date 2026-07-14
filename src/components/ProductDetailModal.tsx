/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, RefreshCw, Scissors, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onBuyNow: (product: Product, size: string) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToBag,
  onBuyNow
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  if (!product) return null;

  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('PKR', 'Rs.');
  };

  const handleAdd = () => {
    onAddToBag(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
    }, 2000);
  };

  const handleBuy = () => {
    onBuyNow(product, selectedSize);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="product-detail-drawer-container">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          {/* Drawer container right alignment */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10 md:pl-16">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-2xl bg-[#FDFDFD] h-full shadow-2xl flex flex-col overflow-y-auto"
            >
              {/* Header with Close option */}
              <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-[#FDFDFD] border-b border-gray-100">
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-400">
                  Luxury Atelier Collection
                </span>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-black transition-colors rounded-full hover:bg-gray-50 cursor-pointer"
                  id="close-detail-modal"
                >
                  <X className="w-5 h-5 stroke-[1.25]" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 flex-1 space-y-8">
                {/* Images & Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <div className="aspect-[3/4] overflow-hidden bg-[#FAF6F0] border border-gray-50">
                    <img
                      src={product.image}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#C5A880] font-semibold">
                        {product.category}
                      </span>
                      <h2 className="font-serif text-xl md:text-2xl text-[#1C1C1C] leading-snug font-light">
                        {product.title}
                      </h2>
                    </div>

                    <p className="font-sans text-lg text-[#C5A880] tracking-wider font-light">
                      {formatPKR(product.price)}
                    </p>

                    <div className="h-[1px] bg-gray-100 my-4" />

                    {/* Sizing Section */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500">
                          Select Size (Standard)
                        </span>
                        <span className="font-sans text-[9px] text-[#C5A880] uppercase tracking-widest flex items-center gap-1">
                          <Scissors className="w-3 h-3" /> Size Chart
                        </span>
                      </div>

                      <div className="flex space-x-2" id="size-selector-group">
                        {product.sizes.map((size) => {
                          const isSelected = selectedSize === size;
                          return (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`w-10 h-10 text-[11px] font-sans tracking-widest uppercase transition-all duration-300 border flex items-center justify-center cursor-pointer ${
                                isSelected
                                  ? 'border-[#C5A880] bg-[#FAF6F0] text-[#C5A880] font-semibold'
                                  : 'border-gray-200 text-gray-500 hover:border-black hover:text-black'
                              }`}
                              id={`size-btn-${size}`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quick Badges */}
                    <div className="pt-4 grid grid-cols-2 gap-3">
                      <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                        <span className="tracking-wide">100% Genuine Fabric</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                        <RefreshCw className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                        <span className="tracking-wide">Hassle-free Exchange</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Extended Details */}
                <div className="space-y-6">
                  {/* Fabric Description */}
                  <div className="space-y-2">
                    <h3 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#1C1C1C] font-semibold">
                      Garment Description
                    </h3>
                    <p className="font-sans text-xs text-gray-600 leading-relaxed tracking-wide font-light">
                      {product.description}
                    </p>
                  </div>

                  {/* Materials & Care */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                    <div>
                      <h4 className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1C1C1C] font-semibold mb-1">
                        Composition & Weave
                      </h4>
                      <p className="font-sans text-[11px] text-gray-500 font-light tracking-wide">
                        {product.material}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1C1C1C] font-semibold mb-1">
                        Royal Care Protocol
                      </h4>
                      <p className="font-sans text-[11px] text-gray-500 font-light tracking-wide leading-relaxed">
                        {product.care}
                      </p>
                    </div>
                  </div>

                  {/* Artisan Story Block */}
                  <div className="bg-[#FAF6F0] p-5 border border-[#C5A880]/15 space-y-2">
                    <h4 className="font-serif text-xs italic text-[#C5A880] tracking-wider">
                      The Handcraft Heritage
                    </h4>
                    <p className="font-sans text-[11px] text-gray-600 leading-relaxed font-light tracking-wide">
                      "{product.artisanStory}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons sticky at bottom */}
              <div className="sticky bottom-0 bg-[#FDFDFD] border-t border-gray-100 p-6 space-y-3">
                <div className="flex space-x-3">
                  <button
                    onClick={handleAdd}
                    className={`flex-1 py-3 px-6 text-xs tracking-[0.25em] uppercase font-sans border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                      addedFeedback
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold'
                        : 'border-black bg-black text-white hover:bg-black/90'
                    }`}
                    id="add-to-bag-button"
                  >
                    {addedFeedback ? 'Added to Bag' : 'Add to Bag'}
                  </button>

                  {/* Add to Wishlist simple toggle */}
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="p-3 border border-gray-200 hover:border-black hover:text-[#C5A880] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-all ${
                        isWishlisted ? 'fill-[#C5A880] text-[#C5A880]' : 'text-gray-500'
                      }`}
                    />
                  </button>
                </div>

                <button
                  onClick={handleBuy}
                  className="w-full py-3.5 px-6 text-xs tracking-[0.25em] uppercase font-sans border border-[#C5A880] bg-[#FAF6F0] text-[#C5A880] hover:bg-[#C5A880] hover:text-white transition-all duration-300 cursor-pointer text-center font-semibold"
                  id="buy-now-button"
                >
                  Buy Now (Cash on Delivery)
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
