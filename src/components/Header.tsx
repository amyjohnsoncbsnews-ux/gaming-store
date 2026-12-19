import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowRight,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CATEGORIES, formatCurrency, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { CategorySlug } from '../types/store';
import { MediaVisual } from './MediaVisual';

export const BrandLogo: React.FC<{ onClick?: () => void; dark?: boolean }> = ({
  onClick,
  dark = false,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
    aria-label="NEXPLAY Home"
  >
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill={dark ? '#8B5CF6' : '#111827'} />
      <path
        d="M9 22V10H12.2L19.8 18.4V10H23V22H19.8L12.2 13.6V22H9Z"
        fill="white"
      />
      <path d="M23 10L26 10L23 14Z" fill="#38BDF8" />
    </svg>
    <span
      className={`text-[19px] font-extrabold tracking-[-0.03em] leading-none ${
        dark ? 'text-white' : 'text-[#111827]'
      }`}
    >
      NEXPLAY
    </span>
  </button>
);

export const Header: React.FC = () => {
  const { navigate, cartCount, wishlist, currentUser, route, setCartDrawerOpen } = useStore();
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [activeMega, setActiveMega] = useState<CategorySlug | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<CategorySlug | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
    setSearchFocused(false);
  }, [route.path]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMega(null);
        setSearchFocused(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.platform && p.platform.toLowerCase().includes(q)) ||
        p.sku.toLowerCase().includes(q) ||
        p.subcategories.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchFocused(false);
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const activeCategoryMeta = activeMega
    ? CATEGORIES.find((c) => c.slug === activeMega) || null
    : null;

  const activeFeaturedProducts = useMemo(() => {
    if (!activeCategoryMeta) return [];
    return activeCategoryMeta.featuredProductIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [activeCategoryMeta]);

  return (
    <div ref={headerRef} className="sticky top-0 z-40 w-full">
      {/* Slim announcement bar (≤ 36px for mobile sticky cap compliance) */}
      {announcementVisible && (
        <div className="bg-[#111827] text-white h-8 sm:h-9 px-4 flex items-center justify-center relative">
          <button
            type="button"
            onClick={() => navigate('/category/games')}
            className="text-[11px] sm:text-xs font-semibold tracking-[0.06em] hover:text-[#38BDF8] transition-colors truncate cursor-pointer"
          >
            FREE SHIPPING ON ELIGIBLE ORDERS OVER ${BUSINESS.freeShippingThreshold}{' '}
            <span className="text-white/40 mx-1.5">|</span>
            <span className="underline underline-offset-2">SHOP NOW</span>
          </button>
          <button
            type="button"
            onClick={() => setAnnouncementVisible(false)}
            className="absolute right-2 sm:right-4 p-1 text-white/60 hover:text-white cursor-pointer"
            aria-label="Dismiss announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header
        className="bg-white/95 backdrop-blur-md border-b border-slate-200/80"
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
          {/* Left: Mobile toggle + Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 -ml-2 text-[#1F2937] hover:text-[#7C3AED] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <BrandLogo onClick={() => navigate('/')} />
          </div>

          {/* Center: EXACTLY SIX Main Categories */}
          <nav
            aria-label="Main categories"
            className="hidden xl:flex items-center gap-6 shrink-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive =
                route.path === `/category/${cat.slug}` || activeMega === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onMouseEnter={() => setActiveMega(cat.slug)}
                  onFocus={() => setActiveMega(cat.slug)}
                  onClick={() => {
                    setActiveMega(null);
                    navigate(`/category/${cat.slug}`);
                  }}
                  className={`relative py-2 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors flex items-center gap-1 cursor-pointer ${
                    isActive ? 'text-[#7C3AED]' : 'text-[#1F2937] hover:text-[#7C3AED]'
                  }`}
                >
                  {cat.name}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      activeMega === cat.slug ? 'rotate-180 text-[#7C3AED]' : 'text-slate-400'
                    }`}
                  />
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[13px] h-0.5 bg-[#8B5CF6]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Search, Account, Wishlist, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Desktop inline search bar */}
            <div className="hidden md:block relative w-52 lg:w-60 mr-1">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Search games, PCs..."
                  aria-label="Search products"
                  className="w-full h-9 pl-9 pr-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#1F2937] placeholder:text-slate-400 focus:bg-white focus:border-[#8B5CF6] transition-colors outline-none"
                />
              </form>

              {searchFocused && searchQuery.trim().length >= 2 && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-[0_18px_40px_-12px_rgba(17,24,39,0.16)] overflow-hidden z-50">
                  {suggestions.length > 0 ? (
                    <div className="py-2">
                      <p className="px-3.5 py-1 text-[11px] font-semibold text-slate-400">
                        Matching products
                      </p>
                      {suggestions.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchQuery('');
                            navigate(`/product/${p.slug}`);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#F8FAFC] text-left transition-colors cursor-pointer"
                        >
                          <div className="w-11 h-9 rounded-md overflow-hidden shrink-0">
                            <MediaVisual
                              src={p.image}
                              alt={p.name}
                              category={p.category}
                              giftCardMeta={p.giftCardMeta}
                              aspectClass="w-full h-full"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#111827] truncate">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-slate-500 tabular-nums">
                              {p.brand} · {formatCurrency(p.price)}
                            </p>
                          </div>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full mt-1 px-3.5 py-2.5 border-t border-slate-100 text-xs font-semibold text-[#7C3AED] hover:bg-[#F8FAFC] flex items-center justify-between cursor-pointer"
                      >
                        <span>View all results for &ldquo;{searchQuery.trim()}&rdquo;</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 text-xs text-slate-500">
                      No matching products found for &ldquo;{searchQuery.trim()}&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile search toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="md:hidden p-2 text-[#1F2937] hover:text-[#7C3AED] transition-colors cursor-pointer"
              aria-label="Open search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navigate(currentUser ? '/account' : '/login')}
              className="p-2 text-[#1F2937] hover:text-[#7C3AED] transition-colors flex items-center gap-1.5 cursor-pointer"
              aria-label={currentUser ? 'Account dashboard' : 'Sign in'}
              title={currentUser ? currentUser.fullName : 'Account'}
            >
              <User className="w-5 h-5" />
              {currentUser && (
                <span className="hidden lg:inline text-xs font-semibold text-[#1F2937] max-w-[78px] truncate">
                  {currentUser.fullName.split(' ')[0]}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('/wishlist')}
              className="relative p-2 text-[#1F2937] hover:text-[#7C3AED] transition-colors cursor-pointer"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#111827] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative p-2 text-[#1F2937] hover:text-[#7C3AED] transition-colors cursor-pointer"
              aria-label={`Shopping cart (${cartCount} items)`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile expandable search row */}
        {searchOpen && (
          <div className="md:hidden px-4 pb-3 border-t border-slate-100 bg-white">
            <form onSubmit={handleSearchSubmit} className="relative mt-2.5 flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search games, PCs, consoles..."
                  className="w-full h-10 pl-9 pr-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#1F2937] focus:bg-white focus:border-[#8B5CF6] outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-4 h-10 bg-[#7C3AED] text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Desktop Mega Menu Dropdown */}
        {activeCategoryMeta && (
          <div
            className="hidden xl:block absolute left-0 right-0 bg-white border-b border-slate-200 shadow-[0_24px_48px_-16px_rgba(17,24,39,0.14)] animate-fade-in"
            onMouseEnter={() => setActiveMega(activeCategoryMeta.slug)}
            onMouseLeave={() => setActiveMega(null)}
          >
            <div className="max-w-[1380px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              {/* Subcategories list */}
              <div className="col-span-3">
                <p className="text-xs font-semibold text-slate-400 mb-3">
                  Browse {activeCategoryMeta.name}
                </p>
                <ul className="space-y-1.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMega(null);
                        navigate(`/category/${activeCategoryMeta.slug}`);
                      }}
                      className="text-sm font-bold text-[#7C3AED] hover:underline flex items-center gap-1.5 py-1 cursor-pointer"
                    >
                      All {activeCategoryMeta.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </li>
                  {activeCategoryMeta.subcategories.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMega(null);
                          navigate(
                            `/category/${activeCategoryMeta.slug}?sub=${encodeURIComponent(sub)}`
                          );
                        }}
                        className="text-sm text-[#1F2937] hover:text-[#7C3AED] py-1 transition-colors cursor-pointer text-left"
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Featured products in category */}
              <div className="col-span-6">
                <p className="text-xs font-semibold text-slate-400 mb-3">
                  Featured in {activeCategoryMeta.name}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {activeFeaturedProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveMega(null);
                        navigate(`/product/${p.slug}`);
                      }}
                      className="group text-left cursor-pointer"
                    >
                      <div className="rounded-lg overflow-hidden mb-2 border border-slate-100">
                        <MediaVisual
                          src={p.image}
                          alt={p.imageAlt}
                          category={p.category}
                          giftCardMeta={p.giftCardMeta}
                          visualTint={p.visualTint}
                          imgClassName="group-hover:scale-105"
                        />
                      </div>
                      <p className="text-xs font-semibold text-[#111827] line-clamp-1 group-hover:text-[#7C3AED] transition-colors">
                        {p.name}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                        {formatCurrency(p.price)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Category highlight card */}
              <div className="col-span-3 flex flex-col justify-between bg-[#F8FAFC] rounded-xl p-5 border border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-[#7C3AED] mb-1">
                    Category spotlight
                  </p>
                  <h4 className="text-base font-bold text-[#111827]">
                    {activeCategoryMeta.name}
                  </h4>
                  <p className="text-xs text-[#64748B] leading-relaxed mt-1.5">
                    {activeCategoryMeta.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMega(null);
                    navigate(`/category/${activeCategoryMeta.slug}`);
                  }}
                  className="mt-4 w-full py-2.5 px-4 bg-[#111827] text-white text-xs font-semibold rounded-lg hover:bg-[#7C3AED] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Shop {activeCategoryMeta.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#111827]/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[320px] max-w-[85vw] bg-white h-full shadow-2xl overflow-y-auto flex flex-col">
            <div className="px-5 h-16 border-b border-slate-200 flex items-center justify-between shrink-0">
              <BrandLogo onClick={() => navigate('/')} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-slate-500 hover:text-[#111827] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 px-4 py-4">
              <p className="px-2 pb-2 text-[11px] font-semibold text-slate-400">
                Shop Categories
              </p>
              <div className="divide-y divide-slate-100">
                {CATEGORIES.map((cat) => {
                  const isOpen = expandedMobileCat === cat.slug;
                  return (
                    <div key={cat.slug} className="py-1">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            navigate(`/category/${cat.slug}`);
                          }}
                          className="flex-1 py-2.5 px-2 text-left text-[15px] font-semibold text-[#111827] hover:text-[#7C3AED] cursor-pointer"
                        >
                          {cat.name}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCat(isOpen ? null : cat.slug)
                          }
                          className="p-2 text-slate-400 hover:text-[#111827] cursor-pointer"
                          aria-label={`Expand ${cat.name} subcategories`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {isOpen && (
                        <div className="pl-4 pb-2 space-y-1">
                          {cat.subcategories.map((sub) => (
                            <button
                              key={sub}
                              type="button"
                              onClick={() => {
                                setMobileOpen(false);
                                navigate(
                                  `/category/${cat.slug}?sub=${encodeURIComponent(sub)}`
                                );
                              }}
                              className="block w-full text-left py-1.5 px-2 text-sm text-[#64748B] hover:text-[#7C3AED] cursor-pointer"
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 space-y-1 px-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(currentUser ? '/account' : '/login');
                  }}
                  className="block w-full text-left py-2 text-sm font-medium text-[#1F2937] hover:text-[#7C3AED] cursor-pointer"
                >
                  {currentUser ? 'Account Dashboard' : 'Sign In / Register'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/track-order');
                  }}
                  className="block w-full text-left py-2 text-sm font-medium text-[#1F2937] hover:text-[#7C3AED] cursor-pointer"
                >
                  Track Order
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/wishlist');
                  }}
                  className="block w-full text-left py-2 text-sm font-medium text-[#1F2937] hover:text-[#7C3AED] cursor-pointer"
                >
                  Wishlist ({wishlist.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/contact');
                  }}
                  className="block w-full text-left py-2 text-sm font-medium text-[#1F2937] hover:text-[#7C3AED] cursor-pointer"
                >
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
