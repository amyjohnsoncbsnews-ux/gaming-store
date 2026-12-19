export type CategorySlug =
  | 'games'
  | 'gaming-pcs'
  | 'laptops'
  | 'gift-cards'
  | 'consoles'
  | 'gaming-chairs';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Pre-Order' | 'Out of Stock';

export type ProductCondition = 'New' | 'Refurbished' | 'Digital Code';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface GiftCardMeta {
  provider: 'PlayStation' | 'Xbox' | 'Nintendo' | 'Steam' | 'NEXPLAY';
  denomination: number;
  accentFrom: string;
  accentTo: string;
  badgeText: string;
  delivery: 'Digital Email Delivery' | 'Physical Card';
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: CategorySlug;
  subcategories: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stockStatus: StockStatus;
  stockCount: number;
  condition: ProductCondition;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  platform?: string;
  edition?: string;
  releaseDate?: string;
  genre?: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  image: string;
  imageAlt: string;
  giftCardMeta?: GiftCardMeta;
  visualTint?: string;
  shippingNote: string;
  returnNote: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  subcategories: string[];
  featuredProductIds: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  isSample?: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
  category: CategorySlug;
  giftCardMeta?: GiftCardMeta;
}

export type OrderStatus = 'Order Placed' | 'Processing' | 'Shipped' | 'Delivered';

export interface Order {
  orderNumber: string;
  userId?: string;
  email: string;
  customerName: string;
  shippingAddress: {
    street: string;
    apartment?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  deliveryMethod: 'standard' | 'express';
  paymentLabel: string;
  items: OrderItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  total: number;
  status: OrderStatus;
  estimatedDelivery: string;
  createdAt: string;
  isDemoOrder: true;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
  addresses: Address[];
}

export interface NewsletterSubscription {
  email: string;
  subscribedAt: string;
}

export interface PromoCodeDef {
  code: string;
  description: string;
  type: 'percent' | 'fixed' | 'shipping';
  value: number;
  minSubtotal: number;
}
