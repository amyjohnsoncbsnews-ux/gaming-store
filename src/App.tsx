import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastBanner } from './components/ToastBanner';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { AccountPage } from './pages/AccountPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import {
  AboutPage,
  AccessibilityPage,
  CareersPage,
  ContactPage,
  CookiePolicyPage,
  DoNotSellPage,
  FaqPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ReturnsPolicyPage,
  ShippingPolicyPage,
  StoreInfoPage,
  TermsPage,
} from './pages/InfoPages';
import { CATEGORY_MAP } from './data/catalog';
import type { CategorySlug } from './types/store';

const RouterView: React.FC = () => {
  const { route } = useStore();
  const path = route.path;

  if (path === '/') return <HomePage />;

  if (path.startsWith('/category/')) {
    const slug = path.replace('/category/', '') as CategorySlug;
    if (slug in CATEGORY_MAP) {
      return <CatalogPage categorySlug={slug} />;
    }
    return <NotFoundPage />;
  }

  if (path.startsWith('/product/')) {
    const slug = path.replace('/product/', '');
    return <ProductDetailPage slug={slug} />;
  }

  if (path === '/search') return <CatalogPage isSearchPage />;
  if (path === '/cart') return <CartPage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/wishlist') return <WishlistPage />;
  if (path === '/account') return <AccountPage initialTab="profile" />;
  if (path === '/orders') return <AccountPage initialTab="orders" />;
  if (path === '/login') return <AccountPage initialMode="login" />;
  if (path === '/register') return <AccountPage initialMode="register" />;
  if (path === '/forgot-password') return <AccountPage initialMode="forgot" />;
  if (path === '/track-order') return <TrackOrderPage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/privacy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;
  if (path === '/shipping') return <ShippingPolicyPage />;
  if (path === '/returns') return <ReturnsPolicyPage />;
  if (path === '/cookies') return <CookiePolicyPage />;
  if (path === '/accessibility') return <AccessibilityPage />;
  if (path === '/do-not-sell') return <DoNotSellPage />;
  if (path === '/careers') return <CareersPage />;
  if (path === '/store-info') return <StoreInfoPage />;

  return <NotFoundPage />;
};

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1F2937]">
        <Header />
        <div className="flex-1">
          <RouterView />
        </div>
        <Footer />
        <CartDrawer />
        <QuickViewModal />
        <ToastBanner />
      </div>
    </StoreProvider>
  );
}
