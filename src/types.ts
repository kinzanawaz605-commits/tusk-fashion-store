/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  category: 'Bridal' | 'Sherwani' | 'Couples' | 'Shalwar Kameez' | 'Kurta';
  price: number; // in PKR
  image: string;
  description: string;
  material: string;
  care: string;
  artisanStory: string;
  sizes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface DeliveryDetails {
  fullName: string;
  phone: string;
  email: string;
  shippingAddress: string;
  city: string;
  additionalNotes?: string;
  paymentMethod: 'COD'; // Cash on Delivery
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  deliveryDetails: DeliveryDetails;
  subtotal: number;
  total: number;
  status: 'In Atelier' | 'Artisan Dispatch' | 'In Transit' | 'Delivered' | 'Cancelled';
}

export type CategoryFilter = 'All' | 'Bridal' | 'Sherwani' | 'Couples' | 'Shalwar Kameez' | 'Kurta';
