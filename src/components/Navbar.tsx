/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, Search, FileText } from 'lucide-react';
import { CategoryFilter } from '../types';

interface NavbarProps {
  currentCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrderTracker: () => void;
  onOpenSearch: () => void;
  placedOrdersCount: number;
}

export default function Navbar({
  currentCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
  onOpenOrderTracker,
  onOpenSearch,
  placedOrdersCount
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFDFD]/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      {/* Royal announcement bar */}
      <div className="w-full bg-[#FAF6F0] py-1.5 px-4 text-center border-b border-[#FAF6F0]">
        <p className="text-[9px] md:text-[10px] tracking-[0.25em] text-[#C5A880] uppercase font-medium">
          Complimentary Royal Delivery Across Pakistan • Handcrafted with Faithfulness to Heritage
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Luxury Wordmark */}
        <div className="flex-1 flex justify-start">
          <button
            onClick={() => onSelectCategory('All')}
            className="font-serif text-2xl md:text-3xl tracking-[0.2em] text-[#1C1C1C] hover:opacity-80 transition-opacity focus:outline-none cursor-pointer"
            id="navbar-brand-logo"
          >
            TUSK
          </button>
        </div>

        {/* Center: Menu links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {(['All', 'Bridal', 'Sherwani', 'Couples', 'Shalwar Kameez', 'Kurta'] as CategoryFilter[]).map((cat) => {
            const isSelected = currentCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`font-sans text-[11px] tracking-[0.2em] uppercase transition-all duration-300 relative py-2 ${
                  isSelected ? 'text-[#C5A880] font-semibold' : 'text-[#1C1C1C] hover:text-[#C5A880]'
                }`}
                id={`nav-link-${cat.toLowerCase().replace(' ', '-')}`}
              >
                {cat === 'All' ? 'Home' : cat}
                {isSelected && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[1px] bg-[#C5A880] transition-all" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Shopping and Utility controls */}
        <div className="flex-1 flex items-center justify-end space-x-5">
          {/* Search Toggle */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#1C1C1C] hover:text-[#C5A880] transition-colors relative cursor-pointer"
            aria-label="Search Collection"
            id="navbar-search-btn"
          >
            <Search className="w-4.5 h-4.5 stroke-[1.25]" />
          </button>

          {/* Placed Orders Tracker */}
          <button
            onClick={onOpenOrderTracker}
            className="p-2 text-[#1C1C1C] hover:text-[#C5A880] transition-colors relative cursor-pointer flex items-center"
            aria-label="Track Placed Orders"
            id="navbar-orders-btn"
          >
            <FileText className="w-4.5 h-4.5 stroke-[1.25]" />
            {placedOrdersCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
            )}
            <span className="hidden md:inline font-sans text-[9px] tracking-[0.15em] uppercase text-gray-400 ml-1">
              {placedOrdersCount > 0 ? `Orders (${placedOrdersCount})` : 'My Orders'}
            </span>
          </button>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="p-2 text-[#1C1C1C] hover:text-[#C5A880] transition-colors relative cursor-pointer"
            aria-label="Shopping Bag"
            id="navbar-cart-btn"
          >
            <ShoppingBag className="w-4.5 h-4.5 stroke-[1.25]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C5A880] text-white text-[8px] font-medium w-4 h-4 rounded-full flex items-center justify-center tracking-tight">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Category Menu Subbar (to allow mobile filtering easily) */}
      <div className="lg:hidden w-full overflow-x-auto bg-[#FDFDFD] border-t border-gray-50 scrollbar-none py-3 px-4 flex space-x-6 items-center justify-start">
        {(['All', 'Bridal', 'Sherwani', 'Couples', 'Shalwar Kameez', 'Kurta'] as CategoryFilter[]).map((cat) => {
          const isSelected = currentCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`font-sans text-[10px] tracking-[0.15em] uppercase whitespace-nowrap transition-all ${
                isSelected ? 'text-[#C5A880] font-semibold' : 'text-gray-500 hover:text-[#C5A880]'
              }`}
            >
              {cat === 'All' ? 'Home' : cat}
            </button>
          );
        })}
      </div>
    </header>
  );
}
