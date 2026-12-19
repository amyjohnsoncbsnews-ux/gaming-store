import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BUSINESS, PROMO_CODES } from '../data/business';
import { getProductById, PRODUCTS } from '../data/catalog';
import { SAMPLE_REVIEWS } from '../data/reviews';
import type {
  Address,
  CartItem,
  NewsletterSubscription,
  Order,
  Product,
  ProductReview,
  PromoCodeDef,
  UserAccount,
} from '../types/store';

const STORAGE_KEYS = {
  cart: 'nexplay_cart_v1',
  wishlist: 'nexplay_wishlist_v1',
  recentlyViewed: 'nexplay_recent_v1',
  promoCode: 'nexplay_promo_v1',
  users: 'nexplay_users_v1',
  currentUserId: 'nexplay_session_uid_v1',
  orders: 'nexplay_orders_v1',
  reviews: 'nexplay_reviews_v1',
  newsletter: 'nexplay_newsletter_v1',
  doNotSell: 'nexplay_donotsell_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors cleanly
  }
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(`${salt}:${password}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Minimal non-crypto fallback only if SubtleCrypto is unavailable
  let h = 2166136261;
  const s = `${salt}:${password}`;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return (h >>> 0).toString(16);
}

function generateSalt(): string {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export interface ParsedRoute {
  path: string;
  query: URLSearchParams;
  rawHash: string;
}

function parseHashRoute(): ParsedRoute {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return {
    path: normalizedPath === '' ? '/' : normalizedPath.replace(/\/+$/, '') || '/',
    query: new URLSearchParams(queryPart),
    rawHash: raw,
  };
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  route: ParsedRoute;
  navigate: (to: string) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedPromo: PromoCodeDef | null;
  discountAmount: number;
  estimatedStandardShipping: number;
  estimatedTax: number;
  estimatedTotal: number;
  addToCart: (productId: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  recentlyViewed: string[];
  recordRecentlyViewed: (productId: string) => void;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;

  currentUser: UserAccount | null;
  registerAccount: (input: { fullName: string; email: string; phone: string; password: string }) => Promise<{ ok: boolean; message: string }>;
  loginAccount: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  logoutAccount: () => void;
  updateProfile: (input: { fullName: string; phone: string }) => void;
  addAddress: (addr: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  orders: Order[];
  placeDemoOrder: (input: {
    customerName: string;
    email: string;
    shippingAddress: Order['shippingAddress'];
    deliveryMethod: 'standard' | 'express';
    paymentLabel: string;
  }) => Order;
  findOrderByNumber: (orderNumber: string) => Order | undefined;

  getReviewsForProduct: (productId: string) => ProductReview[];
  addReview: (input: { productId: string; author: string; rating: number; title: string; body: string }) => void;

  newsletterSubscriptions: NewsletterSubscription[];
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };

  doNotSellOptOut: boolean;
  setDoNotSellOptOut: (val: boolean) => void;

  toast: ToastMessage | null;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHashRoute());
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(STORAGE_KEYS.wishlist, []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.recentlyViewed, [])
  );
  const [promoCodeString, setPromoCodeString] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.promoCode, '')
  );
  const [users, setUsers] = useState<UserAccount[]>(() => readStorage<UserAccount[]>(STORAGE_KEYS.users, []));
  const [currentUserId, setCurrentUserId] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.currentUserId, '')
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.orders, []));
  const [userReviews, setUserReviews] = useState<ProductReview[]>(() =>
    readStorage<ProductReview[]>(STORAGE_KEYS.reviews, [])
  );
  const [newsletterSubscriptions, setNewsletterSubscriptions] = useState<NewsletterSubscription[]>(() =>
    readStorage<NewsletterSubscription[]>(STORAGE_KEYS.newsletter, [])
  );
  const [doNotSellOptOut, setDoNotSellOptOutState] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.doNotSell, false)
  );

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Sync route on hash change
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Persist slices cleanly
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.recentlyViewed, recentlyViewed), [recentlyViewed]);
  useEffect(() => writeStorage(STORAGE_KEYS.promoCode, promoCodeString), [promoCodeString]);
  useEffect(() => writeStorage(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeStorage(STORAGE_KEYS.currentUserId, currentUserId), [currentUserId]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.reviews, userReviews), [userReviews]);
  useEffect(() => writeStorage(STORAGE_KEYS.newsletter, newsletterSubscriptions), [newsletterSubscriptions]);
  useEffect(() => writeStorage(STORAGE_KEYS.doNotSell, doNotSellOptOut), [doNotSellOptOut]);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 100);
    setToast({ id, text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === toast.id ? null : prev));
    }, 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const current = window.location.hash.replace(/^#/, '') || '/';
    if (current === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = target;
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return product ? sum + product.price * item.quantity : sum;
    }, 0);
  }, [cart]);

  const appliedPromo = useMemo(() => {
    if (!promoCodeString) return null;
    const match = PROMO_CODES.find((p) => p.code === promoCodeString.toUpperCase());
    if (!match) return null;
    if (cartSubtotal < match.minSubtotal) return null;
    return match;
  }, [promoCodeString, cartSubtotal]);

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.type === 'percent') {
      return Number(((cartSubtotal * appliedPromo.value) / 100).toFixed(2));
    }
    if (appliedPromo.type === 'fixed') {
      return Math.min(appliedPromo.value, cartSubtotal);
    }
    return 0;
  }, [appliedPromo, cartSubtotal]);

  const hasPhysicalItems = useMemo(() => {
    return cart.some((item) => {
      const p = getProductById(item.productId);
      return p && p.condition !== 'Digital Code';
    });
  }, [cart]);

  const estimatedStandardShipping = useMemo(() => {
    if (cart.length === 0 || !hasPhysicalItems) return 0;
    if (appliedPromo?.type === 'shipping') return 0;
    return cartSubtotal >= BUSINESS.freeShippingThreshold ? 0 : BUSINESS.standardShippingFee;
  }, [cart.length, hasPhysicalItems, cartSubtotal, appliedPromo]);

  const estimatedTax = useMemo(() => {
    const taxable = Math.max(0, cartSubtotal - discountAmount);
    return Number((taxable * BUSINESS.estimatedTaxRate).toFixed(2));
  }, [cartSubtotal, discountAmount]);

  const estimatedTotal = useMemo(() => {
    return Number(
      Math.max(0, cartSubtotal - discountAmount + estimatedStandardShipping + estimatedTax).toFixed(2)
    );
  }, [cartSubtotal, discountAmount, estimatedStandardShipping, estimatedTax]);

  const addToCart = useCallback(
    (productId: string, quantity = 1, openDrawer = false) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(1, Math.min(10, Math.floor(quantity)));
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(10, i.quantity + safeQty) }
              : i
          );
        }
        return [...prev, { productId, quantity: safeQty }];
      });
      if (openDrawer) {
        setCartDrawerOpen(true);
      } else {
        showToast(`Added ${product.name} to cart`, 'success');
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(10, quantity) } : i))
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      if (product) showToast(`Removed ${product.name} from cart`, 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCodeString('');
  }, []);

  const applyPromoCode = useCallback(
    (code: string) => {
      const cleaned = code.trim().toUpperCase();
      if (!cleaned) return { ok: false, message: 'Enter a promo code.' };
      const def = PROMO_CODES.find((p) => p.code === cleaned);
      if (!def) {
        return {
          ok: false,
          message: 'Code not recognized. Try demo codes NEXPLAY10, LEVELUP15, or FREESHIP.',
        };
      }
      if (cartSubtotal < def.minSubtotal) {
        return {
          ok: false,
          message: `${def.code} requires a minimum subtotal of $${def.minSubtotal.toFixed(2)}.`,
        };
      }
      setPromoCodeString(def.code);
      return { ok: true, message: `${def.code} applied: ${def.description}` };
    },
    [cartSubtotal]
  );

  const removePromoCode = useCallback(() => {
    setPromoCodeString('');
    showToast('Promo code removed', 'info');
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`, 'success');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  }, []);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  const registerAccount = useCallback(
    async (input: { fullName: string; email: string; phone: string; password: string }) => {
      const email = input.email.trim().toLowerCase();
      if (!input.fullName.trim() || !email.includes('@') || input.password.length < 6) {
        return { ok: false, message: 'Provide your name, a valid email, and a password (6+ characters).' };
      }
      if (users.some((u) => u.email === email)) {
        return { ok: false, message: 'An account with this email already exists in this browser.' };
      }
      const salt = generateSalt();
      const passwordHash = await hashPassword(input.password, salt);
      const newUser: UserAccount = {
        id: `usr-${Date.now()}`,
        fullName: input.fullName.trim(),
        email,
        phone: input.phone.trim(),
        passwordHash,
        salt,
        createdAt: new Date().toISOString(),
        addresses: [],
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUserId(newUser.id);
      showToast(`Welcome to NEXPLAY, ${newUser.fullName.split(' ')[0]}`, 'success');
      return { ok: true, message: 'Account created locally for this demo.' };
    },
    [users, showToast]
  );

  const loginAccount = useCallback(
    async (emailRaw: string, password: string) => {
      const email = emailRaw.trim().toLowerCase();
      const found = users.find((u) => u.email === email);
      if (!found) {
        return { ok: false, message: 'No demo account found for that email address.' };
      }
      const computed = await hashPassword(password, found.salt);
      if (computed !== found.passwordHash) {
        return { ok: false, message: 'Incorrect password. Please try again.' };
      }
      setCurrentUserId(found.id);
      showToast(`Signed in as ${found.fullName}`, 'success');
      return { ok: true, message: 'Signed in successfully.' };
    },
    [users, showToast]
  );

  const logoutAccount = useCallback(() => {
    setCurrentUserId('');
    showToast('Signed out of demo account', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    (input: { fullName: string; phone: string }) => {
      if (!currentUserId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserId
            ? { ...u, fullName: input.fullName.trim() || u.fullName, phone: input.phone.trim() }
            : u
        )
      );
      showToast('Profile details updated', 'success');
    },
    [currentUserId, showToast]
  );

  const addAddress = useCallback(
    (addr: Omit<Address, 'id'>) => {
      if (!currentUserId) return;
      const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== currentUserId) return u;
          const makeDefault = addr.isDefault || u.addresses.length === 0;
          const existing = makeDefault
            ? u.addresses.map((a) => ({ ...a, isDefault: false }))
            : u.addresses;
          return { ...u, addresses: [...existing, { ...newAddr, isDefault: makeDefault }] };
        })
      );
      showToast('Address saved', 'success');
    },
    [currentUserId, showToast]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      if (!currentUserId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserId ? { ...u, addresses: u.addresses.filter((a) => a.id !== id) } : u
        )
      );
      showToast('Address removed', 'info');
    },
    [currentUserId, showToast]
  );

  const setDefaultAddress = useCallback(
    (id: string) => {
      if (!currentUserId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserId
            ? { ...u, addresses: u.addresses.map((a) => ({ ...a, isDefault: a.id === id })) }
            : u
        )
      );
      showToast('Default address updated', 'success');
    },
    [currentUserId, showToast]
  );

  const placeDemoOrder = useCallback(
    (input: {
      customerName: string;
      email: string;
      shippingAddress: Order['shippingAddress'];
      deliveryMethod: 'standard' | 'express';
      paymentLabel: string;
    }) => {
      const orderItems = cart
        .map((item) => {
          const p = getProductById(item.productId);
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            brand: p.brand,
            price: p.price,
            quantity: item.quantity,
            image: p.image,
            category: p.category,
            giftCardMeta: p.giftCardMeta,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const shippingFee =
        !hasPhysicalItems
          ? 0
          : input.deliveryMethod === 'express'
          ? BUSINESS.expressShippingFee
          : estimatedStandardShipping;

      const subtotal = cartSubtotal;
      const discount = discountAmount;
      const tax = Number((Math.max(0, subtotal - discount) * BUSINESS.estimatedTaxRate).toFixed(2));
      const total = Number(Math.max(0, subtotal - discount + shippingFee + tax).toFixed(2));
      const rand = Math.floor(1000 + Math.random() * 9000);
      const orderNumber = `NXP-2026-${rand}`;

      const estDate =
        !hasPhysicalItems
          ? 'Instant Demo Summary'
          : input.deliveryMethod === 'express'
          ? 'Estimated 1–3 business days after dispatch'
          : 'Estimated 3–7 business days after dispatch';

      const newOrder: Order = {
        orderNumber,
        userId: currentUser?.id,
        email: input.email.trim(),
        customerName: input.customerName.trim(),
        shippingAddress: input.shippingAddress,
        deliveryMethod: input.deliveryMethod,
        paymentLabel: input.paymentLabel,
        items: orderItems,
        subtotal,
        discountCode: appliedPromo?.code,
        discountAmount: discount,
        shippingFee,
        taxAmount: tax,
        total,
        status: 'Processing',
        estimatedDelivery: estDate,
        createdAt: new Date().toISOString(),
        isDemoOrder: true,
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [cart, hasPhysicalItems, estimatedStandardShipping, cartSubtotal, discountAmount, appliedPromo, currentUser, clearCart]
  );

  const findOrderByNumber = useCallback(
    (orderNumber: string) => {
      const cleaned = orderNumber.trim().toUpperCase();
      return orders.find((o) => o.orderNumber.toUpperCase() === cleaned);
    },
    [orders]
  );

  const getReviewsForProduct = useCallback(
    (productId: string) => {
      const combined = [
        ...userReviews.filter((r) => r.productId === productId),
        ...SAMPLE_REVIEWS.filter((r) => r.productId === productId),
      ];
      return combined;
    },
    [userReviews]
  );

  const addReview = useCallback(
    (input: { productId: string; author: string; rating: number; title: string; body: string }) => {
      const newRev: ProductReview = {
        id: `rev-${Date.now()}`,
        productId: input.productId,
        author: input.author.trim() || 'Guest Customer',
        rating: Math.max(1, Math.min(5, Math.round(input.rating))),
        title: input.title.trim(),
        body: input.body.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
        isSample: false,
      };
      setUserReviews((prev) => [newRev, ...prev]);
      showToast('Review submitted (saved locally)', 'success');
    },
    [showToast]
  );

  const subscribeNewsletter = useCallback(
    (emailRaw: string) => {
      const email = emailRaw.trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, message: 'Please enter a valid email address.' };
      }
      if (newsletterSubscriptions.some((s) => s.email === email)) {
        return { ok: false, message: 'This email is already subscribed (demo list).' };
      }
      setNewsletterSubscriptions((prev) => [{ email, subscribedAt: new Date().toISOString() }, ...prev]);
      return { ok: true, message: 'Subscribed! Your preference has been saved locally for this demo.' };
    },
    [newsletterSubscriptions]
  );

  const setDoNotSellOptOut = useCallback(
    (val: boolean) => {
      setDoNotSellOptOutState(val);
      showToast(
        val ? 'Opt-out preference saved locally' : 'Privacy preference updated locally',
        'info'
      );
    },
    [showToast]
  );

  const value: StoreContextValue = {
    route,
    navigate,
    cart,
    cartCount,
    cartSubtotal,
    appliedPromo,
    discountAmount,
    estimatedStandardShipping,
    estimatedTax,
    estimatedTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    wishlist,
    toggleWishlist,
    isWishlisted,
    recentlyViewed,
    recordRecentlyViewed,
    quickViewProduct,
    openQuickView: setQuickViewProduct,
    closeQuickView: () => setQuickViewProduct(null),
    cartDrawerOpen,
    setCartDrawerOpen,
    currentUser,
    registerAccount,
    loginAccount,
    logoutAccount,
    updateProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    orders,
    placeDemoOrder,
    findOrderByNumber,
    getReviewsForProduct,
    addReview,
    newsletterSubscriptions,
    subscribeNewsletter,
    doNotSellOptOut,
    setDoNotSellOptOut,
    toast,
    showToast,
    dismissToast: () => setToast(null),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export { PRODUCTS };
