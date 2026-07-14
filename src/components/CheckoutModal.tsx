/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Truck, Sparkles, ClipboardCheck } from 'lucide-react';
import { CartItem, DeliveryDetails, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  directProduct?: { product: any; size: string } | null;
  onPlaceOrder: (details: DeliveryDetails, items: CartItem[]) => void;
}

const CITIES = [
  'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 
  'Peshawar', 'Quetta', 'Multan', 'Sialkot', 'Gujranwala', 
  'Hyderabad', 'Bahawalpur', 'Abbottabad', 'Sargodha', 'Jhelum'
];

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  directProduct,
  onPlaceOrder
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('Lahore');
  const [additionalNotes, setAdditionalNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);

  // Determine items to checkout
  const checkoutItems: CartItem[] = directProduct
    ? [{ product: directProduct.product, quantity: 1, selectedSize: directProduct.size }]
    : cartItems;

  const subtotal = checkoutItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('PKR', 'Rs.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !shippingAddress || !email) {
      alert('Please fill in all mandatory royal delivery fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury order booking
    setTimeout(() => {
      const orderId = `TUSK-${Date.now().toString().slice(-6)}`;
      const details: DeliveryDetails = {
        fullName,
        phone,
        email,
        shippingAddress,
        city,
        additionalNotes,
        paymentMethod: 'COD'
      };

      const newOrder: Order = {
        id: orderId,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        items: [...checkoutItems],
        deliveryDetails: details,
        subtotal: subtotal,
        total: subtotal,
        status: 'In Atelier'
      };

      onPlaceOrder(details, checkoutItems);
      setSuccessOrder(newOrder);
      setIsSubmitting(false);
      
      // Clear fields
      setFullName('');
      setPhone('');
      setEmail('');
      setShippingAddress('');
      setAdditionalNotes('');
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" id="checkout-sheet-modal">
          {/* Backdrop click closes only if not successful */}
          {!successOrder && (
            <div className="absolute inset-0" onClick={onClose} />
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FDFDFD] w-full max-w-2xl shadow-2xl relative z-10 flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-[#FDFDFD] sticky top-0 z-10">
              <div>
                <h3 className="font-serif text-lg text-[#1C1C1C] tracking-wide">
                  {successOrder ? 'Royal Order Entrusted' : 'Atelier Checkout'}
                </h3>
                <p className="text-[9px] font-sans text-[#C5A880] tracking-[0.2em] uppercase">
                  {successOrder ? 'Stitching in Process' : 'Cash On Delivery Secure Dispatch'}
                </p>
              </div>
              {!successOrder && (
                <button
                  onClick={onClose}
                  className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
                  id="close-checkout-modal"
                >
                  <X className="w-5 h-5 stroke-[1.25]" />
                </button>
              )}
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 flex-1">
              {!successOrder ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Form (8 cols) */}
                  <form onSubmit={handleSubmit} className="space-y-5 md:col-span-7" id="cod-checkout-form">
                    <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 font-semibold border-b border-gray-50 pb-2">
                      1. Delivery Destination Details
                    </h4>

                    {/* Name */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans tracking-[0.1em] uppercase text-gray-500 font-medium">
                        Recipient Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Amina Nawaz"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-gray-100 p-3 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:bg-[#FDFDFD] transition-all"
                        id="checkout-name-input"
                      />
                    </div>

                    {/* Phone/WhatsApp */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans tracking-[0.1em] uppercase text-gray-500 font-medium">
                        WhatsApp / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0300 1234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-gray-100 p-3 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:bg-[#FDFDFD] transition-all"
                        id="checkout-phone-input"
                      />
                      <span className="text-[9px] text-gray-400 font-sans tracking-wide">
                        Mandatory for courier verification.
                      </span>
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans tracking-[0.1em] uppercase text-gray-500 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. amina@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-gray-100 p-3 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:bg-[#FDFDFD] transition-all"
                        id="checkout-email-input"
                      />
                    </div>

                    {/* City */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans tracking-[0.1em] uppercase text-gray-500 font-medium">
                        City of Residence *
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-gray-100 p-3 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:bg-[#FDFDFD] transition-all appearance-none cursor-pointer"
                        id="checkout-city-select"
                      >
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Address */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans tracking-[0.1em] uppercase text-gray-500 font-medium">
                        Detailed Shipping Address *
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="House No, Street Name, Sector, Area Name"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-gray-100 p-3 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:bg-[#FDFDFD] transition-all resize-none"
                        id="checkout-address-textarea"
                      />
                    </div>

                    {/* Special Notes */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans tracking-[0.1em] uppercase text-gray-500 font-medium">
                        Tailoring Notes / Delivery Instructions (Optional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Custom sleeves lining, call before dispatch..."
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        className="w-full bg-[#FAF6F0] border border-gray-100 p-3 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:bg-[#FDFDFD] transition-all resize-none"
                      />
                    </div>

                    {/* COD Info Notice */}
                    <div className="p-4 bg-[#FAF6F0] border border-[#C5A880]/15 flex items-start space-x-3 rounded-sm">
                      <Truck className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h5 className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#C5A880] font-semibold">
                          Cash On Delivery Secured
                        </h5>
                        <p className="font-sans text-[10px] text-gray-500 leading-normal font-light">
                          Our premium garments require no prepayment. Inspect and pay our royal partner couriers at your doorstep when they deliver.
                        </p>
                      </div>
                    </div>

                    {/* Place Order Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-black text-white text-xs tracking-[0.25em] uppercase font-sans font-semibold hover:bg-[#C5A880] transition-colors duration-300 disabled:bg-gray-400 cursor-pointer"
                      id="place-order-submit-btn"
                    >
                      {isSubmitting ? 'Verifying Atelier Measurements...' : 'Confirm Cash on Delivery Order'}
                    </button>
                  </form>

                  {/* Right Column: Order Summary (5 cols) */}
                  <div className="md:col-span-5 space-y-6 bg-[#FAF6F0]/50 p-5 border border-gray-50 rounded-sm">
                    <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 font-semibold border-b border-gray-100 pb-2">
                      2. Selected Atelier Items
                    </h4>

                    <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                      {checkoutItems.map((item, index) => (
                        <div key={`${item.product.id}-${item.selectedSize}-${index}`} className="flex items-center space-x-3">
                          <div className="w-12 aspect-[3/4] bg-white overflow-hidden shrink-0 border border-gray-100">
                            <img
                              src={item.product.image}
                              alt={item.product.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-serif text-[11px] text-[#1C1C1C] truncate">
                              {item.product.title}
                            </h5>
                            <div className="flex items-center space-x-1.5 text-[9px] font-sans">
                              <span className="text-gray-400">Size: {item.selectedSize}</span>
                              <span className="text-gray-300">•</span>
                              <span className="text-gray-400">Qty: {item.quantity}</span>
                            </div>
                          </div>
                          <span className="font-sans text-[11px] text-[#1C1C1C] font-medium shrink-0">
                            {formatPKR(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-2 pt-4 border-t border-gray-100">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span className="font-sans">Couture Subtotal</span>
                        <span className="font-sans">{formatPKR(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span className="font-sans">Stitching & Tailoring</span>
                        <span className="font-sans text-emerald-600 uppercase tracking-widest text-[9px] font-semibold">
                          Free
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span className="font-sans">Doorstep Express Shipping</span>
                        <span className="font-sans text-[#C5A880] uppercase tracking-widest text-[9px] font-semibold">
                          Free
                        </span>
                      </div>
                      <div className="h-[1px] bg-gray-200/50 my-2" />
                      <div className="flex justify-between items-center">
                        <span className="font-serif text-xs text-[#1C1C1C]">Grand Total</span>
                        <span className="font-sans text-sm font-semibold text-[#1C1C1C]">
                          {formatPKR(subtotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* SUCCESS SCREEN */
                <div className="py-8 text-center space-y-6 max-w-lg mx-auto" id="checkout-success-view">
                  <div className="relative inline-flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15 }}
                      className="w-16 h-16 bg-[#FAF6F0] rounded-full flex items-center justify-center text-[#C5A880] border border-[#C5A880]/20"
                    >
                      <Check className="w-8 h-8 stroke-[1.5]" />
                    </motion.div>
                    {/* Floating decorative elements */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                      className="absolute -top-1 -right-1 text-[#C5A880]"
                    >
                      <Sparkles className="w-4 h-4" />
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl text-[#1C1C1C] font-light">
                      Order Entrusted to Our Artisans
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 tracking-[0.15em] uppercase font-medium">
                      Reference: <span className="font-mono text-[#C5A880] font-bold">{successOrder.id}</span>
                    </p>
                  </div>

                  <div className="h-[1px] bg-gray-100 w-16 mx-auto" />

                  <div className="bg-[#FAF6F0] p-6 space-y-4 text-left border border-[#C5A880]/10 rounded-sm">
                    <div className="flex items-start space-x-3">
                      <ClipboardCheck className="w-4.5 h-4.5 text-[#C5A880] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h5 className="font-sans text-[11px] tracking-[0.1em] uppercase text-gray-700 font-semibold">
                          Measurement & Fabric Verification
                        </h5>
                        <p className="font-sans text-[11px] text-gray-500 leading-relaxed font-light">
                          Your premium apparel has been assigned to our weaving atelier in Lahore. A TUSK dispatch officer will call or message you on WhatsApp at <strong className="font-semibold text-gray-700">{successOrder.deliveryDetails.phone}</strong> shortly to verify measurements and finalize your customized handcraft timeline.
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200/50 space-y-1">
                      <p className="text-[10px] font-sans text-gray-400">
                        <strong className="text-gray-600">Client Name:</strong> {successOrder.deliveryDetails.fullName}
                      </p>
                      <p className="text-[10px] font-sans text-gray-400">
                        <strong className="text-gray-600">Secure Destination:</strong> {successOrder.deliveryDetails.shippingAddress}, {successOrder.deliveryDetails.city}
                      </p>
                      <p className="text-[10px] font-sans text-gray-400">
                        <strong className="text-gray-600">Stitching Queue:</strong> Est. dispatch in 3-5 working days
                      </p>
                    </div>
                  </div>

                  <p className="font-sans text-[10px] text-gray-400 leading-relaxed max-w-sm mx-auto">
                    A confirmation email has been dispatched to <span className="text-gray-600">{successOrder.deliveryDetails.email}</span>. Thank you for choosing the faithfulness of royal traditional wear.
                  </p>

                  <button
                    onClick={onClose}
                    className="py-3 px-8 border border-black text-black text-[10px] tracking-[0.25em] uppercase font-sans font-semibold hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer"
                    id="success-close-btn"
                  >
                    Return to Atelier Storefront
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
