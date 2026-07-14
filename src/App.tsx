/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Shield, Award, Package, Clock, Heart, SlidersHorizontal, ArrowUp } from 'lucide-react';
import { Product, CartItem, DeliveryDetails, Order, CategoryFilter } from './types';
import { PRODUCTS } from './data';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';

export default function App() {
  // --- STATE DECLARATIONS ---
  const [currentCategory, setCurrentCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [directCheckoutProduct, setDirectCheckoutProduct] = useState<{ product: Product; size: string } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState<boolean>(false);

  const [sortOption, setSortOption] = useState<'default' | 'priceAsc' | 'priceDesc'>('default');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const productsSectionRef = useRef<HTMLDivElement>(null);

  // --- PERSISTENCE (LOCAL STORAGE) ---
  useEffect(() => {
    // Load initial cart and orders from storage
    const savedCart = localStorage.getItem('tusk_cart');
    const savedOrders = localStorage.getItem('tusk_orders');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error parsing cart from storage', e);
      }
    }
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error('Error parsing orders from storage', e);
      }
    }
  }, []);

  const saveCartToStorage = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('tusk_cart', JSON.stringify(newCart));
  };

  const saveOrdersToStorage = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('tusk_orders', JSON.stringify(newOrders));
  };

  // --- SCROLL TO TOP LISTENER ---
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- CART HANDLERS ---
  const handleAddToBag = (product: Product, size: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedSize === size
    );

    let updatedCart = [...cart];
    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart.push({ product, quantity: 1, selectedSize: size });
    }
    saveCartToStorage(updatedCart);
  };

  const handleUpdateCartQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, size);
      return;
    }
    const updatedCart = cart.map((item) => {
      if (item.product.id === productId && item.selectedSize === size) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCartToStorage(updatedCart);
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    const updatedCart = cart.filter(
      (item) => !(item.product.id === productId && item.selectedSize === size)
    );
    saveCartToStorage(updatedCart);
  };

  const handleBuyNowDirect = (product: Product, size: string) => {
    setDirectCheckoutProduct({ product, size });
    setIsDetailOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePlaceCODOrder = (details: DeliveryDetails, orderedItems: CartItem[]) => {
    const orderId = `TUSK-${Date.now().toString().slice(-6)}`;
    const totalCost = orderedItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    
    const newOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      items: orderedItems,
      deliveryDetails: details,
      subtotal: totalCost,
      total: totalCost,
      status: 'In Atelier'
    };

    const updatedOrders = [newOrder, ...orders];
    saveOrdersToStorage(updatedOrders);

    // If checkout was from cart, clear cart
    if (!directCheckoutProduct) {
      saveCartToStorage([]);
    }
    setDirectCheckoutProduct(null);
  };

  // --- ACTIONS ---
  const handleSelectCategory = (category: CategoryFilter) => {
    setCurrentCategory(category);
    setSearchQuery('');
    // Scroll smoothly to products grid
    setTimeout(() => {
      productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const handleExploreCollection = () => {
    setCurrentCategory('All');
    productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // --- FILTER & SORT PRODUCTS ---
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = currentCategory === 'All' || p.category === currentCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.material.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'priceAsc') return a.price - b.price;
    if (sortOption === 'priceDesc') return b.price - a.price;
    return 0; // default sort
  });

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1C1C1C] font-sans selection:bg-[#C5A880]/30 selection:text-black">
      
      {/* 1. STICKY ATELIER NAVBAR */}
      <Navbar
        currentCategory={currentCategory}
        onSelectCategory={handleSelectCategory}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        onOpenSearch={() => setIsSearchOpen(!isSearchOpen)}
        placedOrdersCount={orders.length}
      />

      {/* 2. OPTION B: PURE TYPOGRAPHY HERO (Rendered on Home / All tab) */}
      <Hero onExploreClick={handleExploreCollection} />

      {/* Interactive Search Bar Panel */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#FAF6F0] border-b border-[#C5A880]/15 overflow-hidden"
          >
            <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center gap-4">
              <div className="relative w-full flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#C5A880]" />
                <input
                  type="text"
                  placeholder="Search pure silks, traditional raw silks, bridal pishwas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#FDFDFD] border border-gray-100 py-3.5 pl-11 pr-5 text-xs font-sans tracking-wide focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880]/15"
                  id="search-input-field"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="flex items-center space-x-3 w-full md:w-auto">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 whitespace-nowrap">
                  {filteredProducts.length} items found
                </span>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="px-5 py-3.5 border border-black/10 text-[10px] tracking-wider uppercase bg-[#FDFDFD] hover:border-black transition-all cursor-pointer w-full md:w-auto"
                >
                  Close Panel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MAIN SHOPPING CATALOG SECTION */}
      <main ref={productsSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12" id="catalog-section">
        
        {/* Filtering & Layout controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-6">
          <div className="space-y-1">
            <h2 className="font-serif text-xl md:text-2xl tracking-wide font-light text-[#1C1C1C]">
              {currentCategory === 'All' ? 'The Atelier Portfolio' : `${currentCategory} Collection`}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.15em] text-[#C5A880] uppercase font-semibold">
              Showing {filteredProducts.length} of {PRODUCTS.length} heirloom creations
            </p>
          </div>

          {/* Sorter Dropdown & Actions */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="font-sans text-[10px] tracking-wider uppercase">Order by</span>
            </div>
            
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="bg-[#FAF6F0] border border-gray-100 p-2.5 text-[10px] font-sans tracking-wider uppercase text-gray-600 focus:outline-none focus:border-[#C5A880] rounded-none cursor-pointer"
              id="catalog-sort-select"
            >
              <option value="default">Default Curated</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Expansive High-Fashion Grid */}
        {sortedProducts.length === 0 ? (
          <div className="py-24 text-center space-y-4 max-w-md mx-auto">
            <p className="font-serif text-lg italic text-gray-400">
              No matching heirloom suits found.
            </p>
            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
              We couldn't locate any handcrafted designs matching "{searchQuery}". Try selecting another category or resetting the search filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setCurrentCategory('All');
              }}
              className="py-2.5 px-6 border border-[#C5A880] text-[#C5A880] text-[10px] tracking-widest uppercase hover:bg-[#C5A880] hover:text-white transition-colors cursor-pointer"
            >
              Reset Atelier Filters
            </button>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12"
            id="product-display-grid"
          >
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => {
                  setSelectedProduct(product);
                  setIsDetailOpen(true);
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* --- BRAND STORY STATEMENT BENTO BLOCK --- */}
      <section className="bg-[#FAF6F0] py-16 md:py-24 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-10">
          <div className="flex items-center justify-center space-x-2">
            <Award className="w-5 h-5 text-[#C5A880] stroke-[1.25]" />
            <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-gray-400 font-medium">Timeless Modest Couture</span>
          </div>

          <h3 className="font-serif text-2xl md:text-3xl text-[#1C1C1C] font-light leading-relaxed max-w-3xl mx-auto">
            "Faithfulness to tradition, handwoven from the finest silk threads, and structured with royal grandeur."
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-3">
              <Shield className="w-5 h-5 text-[#C5A880] stroke-[1.25]" />
              <h4 className="font-sans text-[11px] tracking-widest uppercase font-semibold text-[#1C1C1C]">100% Pure Silks</h4>
              <p className="font-sans text-[10px] text-gray-500 leading-relaxed font-light">We use only handloomed Banarsi jacquards, winter-grade Swati Karandi, and authentic Italian nets.</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Package className="w-5 h-5 text-[#C5A880] stroke-[1.25]" />
              <h4 className="font-sans text-[11px] tracking-widest uppercase font-semibold text-[#1C1C1C]">Secured Cash on Delivery</h4>
              <p className="font-sans text-[10px] text-gray-500 leading-relaxed font-light">Order with confidence across any city in Pakistan. Pay easily at your doorstep upon courier arrival.</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Clock className="w-5 h-5 text-[#C5A880] stroke-[1.25]" />
              <h4 className="font-sans text-[11px] tracking-widest uppercase font-semibold text-[#1C1C1C]">Bespoke Sizing Consultation</h4>
              <p className="font-sans text-[10px] text-gray-500 leading-relaxed font-light">Every design is tailored with custom allowances. Receive expert WhatsApp fitting guidance post-booking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#FAF6F0]/40 text-[#1C1C1C] pt-20 pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-16 border-b border-gray-100">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-5">
            <h4 className="font-serif text-xl tracking-[0.2em] text-[#1C1C1C]">TUSK</h4>
            <p className="font-sans text-xs text-gray-500 max-w-sm leading-relaxed tracking-wide font-light">
              TUSK represents the epitome of high-end traditional Pakistani apparel. We specialize in royal wedding sherwanis, embroidered bridal lehengas, and elegant modest daily wear.
            </p>
            <div className="pt-2 text-gray-400 text-[10px] font-sans">
              © {new Date().getFullYear()} TUSK Couture. Inspired by Agha Noor Bridal. All Rights Reserved.
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 font-bold">Atelier Portfolios</h5>
            <ul className="space-y-2 text-xs font-sans font-light text-gray-600 tracking-wide">
              {(['Bridal', 'Sherwani', 'Couples', 'Shalwar Kameez', 'Kurta'] as CategoryFilter[]).map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleSelectCategory(cat)}
                    className="hover:text-[#C5A880] transition-colors cursor-pointer"
                  >
                    {cat} Outfits
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service / Polices */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500 font-bold">Customer Assistance</h5>
            <ul className="space-y-2 text-xs font-sans font-light text-gray-600 tracking-wide">
              <li>Exchange Policy (14 days, unworn creations)</li>
              <li>Order Stitching Timelines (Standard: 3-5 days)</li>
              <li>Lahore Flagship Atelier: MM Alam Road, Gulberg III</li>
              <li>Karachi Couture Lounge: Zamzama Commercial Lane 4</li>
              <li>Official Inquiries: <span className="text-[#C5A880]">concierge@tuskcouture.pk</span></li>
            </ul>
          </div>
        </div>

        {/* Small footer brand note */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-sans text-gray-400">
          <p>Hand-tailored meticulously inside Pakistan with authentic generational looms.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-[#C5A880] fill-[#C5A880]" /> for royal fashion connoisseurs.
          </p>
        </div>
      </footer>

      {/* 4. SEAMLESS INTERACTIVE SLIDE-OUTS AND MODALS */}
      
      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedProduct(null);
        }}
        onAddToBag={handleAddToBag}
        onBuyNow={handleBuyNowDirect}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onTriggerCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* COD Checkout Sheet */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false);
          setDirectCheckoutProduct(null);
        }}
        cartItems={cart}
        directProduct={directCheckoutProduct}
        onPlaceOrder={handlePlaceCODOrder}
      />

      {/* Order Tracker Drawer */}
      <OrderTracker
        isOpen={isOrderTrackerOpen}
        onClose={() => setIsOrderTrackerOpen(false)}
        orders={orders}
      />

      {/* Smooth scroll-to-top floating asset */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 bg-[#1C1C1C] text-white p-3 shadow-lg border border-gray-800 hover:bg-[#C5A880] transition-colors z-30 cursor-pointer"
            id="scroll-to-top-btn"
          >
            <ArrowUp className="w-4.5 h-4.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
