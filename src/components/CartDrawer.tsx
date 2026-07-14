/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, selectedSize: string, quantity: number) => void;
  onRemoveItem: (productId: string, selectedSize: string) => void;
  onTriggerCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onTriggerCheckout
}: CartDrawerProps) {
  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('PKR', 'Rs.');
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="shopping-bag-drawer-container">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10 md:pl-16">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-[#FDFDFD] h-full shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-gray-100 bg-[#FDFDFD]">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-4 h-4 text-[#C5A880] stroke-[1.5]" />
                  <span className="font-serif text-md tracking-wider text-[#1C1C1C]">
                    Shopping Bag ({cartItems.length})
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-black transition-colors rounded-full hover:bg-gray-50 cursor-pointer"
                  id="close-cart-drawer"
                >
                  <X className="w-5 h-5 stroke-[1.25]" />
                </button>
              </div>

              {/* Items Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
                    <ShoppingBag className="w-8 h-8 text-gray-300 stroke-[1]" />
                    <p className="font-serif text-sm italic text-gray-400">
                      Your luxurious bag is currently empty.
                    </p>
                    <button
                      onClick={onClose}
                      className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880] border-b border-[#C5A880] pb-1 hover:text-[#B0926A] hover:border-[#B0926A] transition-colors"
                    >
                      Return to Gallery
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5" id="cart-items-list">
                    {cartItems.map((item, index) => (
                      <div
                        key={`${item.product.id}-${item.selectedSize}-${index}`}
                        className="flex items-start space-x-4 pb-5 border-b border-gray-50"
                        id={`cart-item-row-${item.product.id}-${item.selectedSize}`}
                      >
                        {/* Image */}
                        <div className="w-16 aspect-[3/4] bg-[#FAF6F0] overflow-hidden shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        {/* Title, size and quantity details */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="font-serif text-[11.5px] text-[#1C1C1C] truncate leading-tight">
                            {item.product.title}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <span className="font-sans text-[9px] text-[#C5A880] uppercase tracking-widest font-semibold bg-[#FAF6F0] px-1.5 py-0.5">
                              Size: {item.selectedSize}
                            </span>
                            <span className="text-[9px] text-gray-400 font-sans tracking-wide">
                              {formatPKR(item.product.price)}
                            </span>
                          </div>

                          {/* Incremental Selector */}
                          <div className="flex items-center space-x-2.5 pt-2">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                              className="w-5 h-5 border border-gray-200 text-gray-500 hover:border-black hover:text-black flex items-center justify-center rounded-sm transition-colors cursor-pointer"
                              id={`cart-minus-qty-${item.product.id}`}
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="font-sans text-xs text-[#1C1C1C] w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                              className="w-5 h-5 border border-gray-200 text-gray-500 hover:border-black hover:text-black flex items-center justify-center rounded-sm transition-colors cursor-pointer"
                              id={`cart-plus-qty-${item.product.id}`}
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>

                        {/* Cost & Delete */}
                        <div className="flex flex-col items-end space-y-3 shrink-0">
                          <span className="font-sans text-xs text-[#1C1C1C] font-medium">
                            {formatPKR(item.product.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                            className="p-1 text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
                            title="Remove item"
                            id={`cart-remove-btn-${item.product.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Subtotal & Action */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-[#FAF6F0] border-t border-gray-100 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span className="font-sans tracking-wide">Atelier Subtotal</span>
                      <span className="font-sans font-medium">{formatPKR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span className="font-sans tracking-wide">Royal Courier Delivery</span>
                      <span className="font-sans text-[#C5A880] uppercase tracking-widest font-semibold text-[9px]">
                        FREE
                      </span>
                    </div>
                    <div className="h-[1px] bg-gray-200/60 my-2" />
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-serif tracking-wide text-[#1C1C1C]">Grand Total</span>
                      <span className="font-sans text-md font-semibold text-[#1C1C1C]">
                        {formatPKR(subtotal)}
                      </span>
                    </div>
                  </div>

                  <p className="text-[9px] text-gray-400 font-sans leading-relaxed tracking-wide">
                    All items are tailored premium traditional fabrics. Delivered Cash on Delivery inside Pakistan in 3-5 working days.
                  </p>

                  <button
                    onClick={onTriggerCheckout}
                    className="w-full bg-[#1C1C1C] text-white py-3 px-6 text-xs tracking-[0.25em] uppercase font-sans font-semibold hover:bg-[#C5A880] transition-all duration-300 cursor-pointer text-center shadow-sm"
                    id="trigger-checkout-btn"
                  >
                    Proceed to Cash on Delivery (COD)
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
