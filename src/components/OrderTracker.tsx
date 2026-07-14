/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, CheckCircle2, CircleDot, Truck, FileText } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export default function OrderTracker({ isOpen, onClose, orders }: OrderTrackerProps) {
  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('PKR', 'Rs.');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="order-tracker-drawer-container">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-screen max-w-lg bg-[#FDFDFD] h-full shadow-2xl relative z-10 flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-gray-100 bg-[#FDFDFD]">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-[#C5A880] stroke-[1.5]" />
                <span className="font-serif text-md tracking-wider text-[#1C1C1C]">
                  My Artisan Bookings
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-black transition-colors rounded-full hover:bg-gray-50 cursor-pointer"
                id="close-orders-drawer"
              >
                <X className="w-5 h-5 stroke-[1.25]" />
              </button>
            </div>

            {/* Scrollable List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {orders.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#FAF6F0] flex items-center justify-center text-[#C5A880]/60 mb-2">
                    <Calendar className="w-6 h-6 stroke-[1]" />
                  </div>
                  <p className="font-serif text-sm italic text-gray-400">
                    No active bookings found.
                  </p>
                  <p className="font-sans text-[10px] text-gray-400 max-w-xs leading-normal font-light">
                    Your bespoke Cash on Delivery orders will appear here once placed, allowing you to trace tailoring states in real-time.
                  </p>
                  <button
                    onClick={onClose}
                    className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880] border-b border-[#C5A880] pb-1 hover:text-[#B0926A] hover:border-[#B0926A] transition-colors"
                  >
                    View Atelier Showcase
                  </button>
                </div>
              ) : (
                <div className="space-y-6" id="orders-list">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-gray-100 p-5 rounded-sm space-y-4 bg-[#FAF6F0]/30"
                      id={`order-card-${order.id}`}
                    >
                      {/* Top Bar info */}
                      <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                        <div className="space-y-1">
                          <p className="font-sans text-[10px] font-semibold text-gray-700">
                            ID: <span className="font-mono text-[#C5A880]">{order.id}</span>
                          </p>
                          <p className="text-[9px] text-gray-400 font-sans">
                            {order.date}
                          </p>
                        </div>
                        <span className="font-sans text-[9px] tracking-[0.15em] uppercase font-semibold text-[#C5A880] bg-[#FAF6F0] px-2 py-0.5 rounded-sm">
                          {order.status}
                        </span>
                      </div>

                      {/* Items row list */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-3 text-xs text-gray-600">
                            <div className="w-8 aspect-[3/4] bg-white overflow-hidden shrink-0 border border-gray-50">
                              <img
                                src={item.product.image}
                                alt={item.product.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-serif text-[11px] text-[#1C1C1C] truncate">
                                {item.product.title}
                              </p>
                              <p className="text-[9px] text-gray-400 font-sans">
                                Size: {item.selectedSize} × Qty: {item.quantity}
                              </p>
                            </div>
                            <span className="font-sans text-[11px] text-gray-700">
                              {formatPKR(item.product.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Custom Stitching Progress Tracker Line */}
                      <div className="space-y-3 pt-3 border-t border-gray-100/50">
                        <h5 className="font-sans text-[9px] tracking-[0.2em] uppercase text-gray-500 font-bold">
                          Atelier Tailoring Timeline
                        </h5>
                        <div className="relative pl-5 space-y-4 before:absolute before:left-1.5 before:top-1.5 before:bottom-1.5 before:w-[1px] before:bg-[#C5A880]/30">
                          {/* Step 1: Placed */}
                          <div className="relative text-[11px] font-sans flex items-start space-x-2.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 absolute -left-5 bg-[#FDFDFD]" />
                            <div className="space-y-0.5">
                              <p className="font-semibold text-[#1C1C1C]">Order Received & Entrusted</p>
                              <p className="text-[9px] text-gray-400">Measurements details registered in Lahori couture</p>
                            </div>
                          </div>

                          {/* Step 2: Tailoring */}
                          <div className="relative text-[11px] font-sans flex items-start space-x-2.5">
                            <CircleDot className="w-3.5 h-3.5 text-[#C5A880] absolute -left-5 bg-[#FDFDFD] animate-pulse" />
                            <div className="space-y-0.5">
                              <p className="font-semibold text-[#1C1C1C]">Tailoring in Atelier</p>
                              <p className="text-[9px] text-gray-400">Generational artisans initiating precise tilla and zari embroidery</p>
                            </div>
                          </div>

                          {/* Step 3: Courier Verification */}
                          <div className="relative text-[11px] font-sans flex items-start space-x-2.5 opacity-50">
                            <Truck className="w-3.5 h-3.5 text-gray-300 absolute -left-5 bg-[#FDFDFD]" />
                            <div className="space-y-0.5">
                              <p className="font-semibold text-gray-700">Secure Courier Dispatch</p>
                              <p className="text-[9px] text-gray-400">Doorstep delivery with cash on delivery checkouts</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Summary footer */}
                      <div className="pt-2 flex justify-between items-center text-xs text-gray-500">
                        <span className="font-sans">Payment Mode: Cash on Delivery</span>
                        <span className="font-sans font-semibold text-gray-700">
                          Total: {formatPKR(order.total)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer advice */}
            <div className="p-6 bg-[#FAF6F0] border-t border-gray-100">
              <p className="text-[10px] text-gray-400 font-sans leading-relaxed text-center">
                Need customized sizing or custom stitching requests? Contact our master designer on WhatsApp at +92-300-TUSKARTISAN for rapid updates.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
