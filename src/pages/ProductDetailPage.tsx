import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Star,
  Truck,
  Check,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  formatCurrency,
  getDiscountPercent,
  getProductBySlug,
  PRODUCTS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaVisual } from '../components/MediaVisual';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

const FRAMINGS: Array<{ id: 'center' | 'zoom' | 'left' | 'right'; label: string }> = [
  { id: 'center', label: 'Studio View' },
  { id: 'zoom', label: 'Close Detail' },
  { id: 'left', label: 'Left Angle' },
  { id: 'right', label: 'Right Angle' },
];

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const {
    navigate,
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    recentlyViewed,
    getReviewsForProduct,
    addReview,
    currentUser,
  } = useStore();

  const product = getProductBySlug(slug);
  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [revAuthor, setRevAuthor] = useState(currentUser?.fullName || '');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revBody, setRevBody] = useState('');
  const [revError, setRevError] = useState('');

  useEffect(() => {
    setQty(1);
    setActiveThumb(0);
    if (product) recordRecentlyViewed(product.id);
  }, [product?.id, recordRecentlyViewed]);

  useEffect(() => {
    if (currentUser?.fullName && !revAuthor) {
      setRevAuthor(currentUser.fullName);
    }
  }, [currentUser?.fullName, revAuthor]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(
      0,
      4
    );
  }, [product]);

  const recentProducts = useMemo(() => {
    if (!product) return [];
    return recentlyViewed
      .filter((id) => id !== product.id)
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 4);
  }, [recentlyViewed, product]);

  if (!product) {
    return (
      <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-[#111827]">Product Not Found</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          This item could not be found in the demonstration catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-6 h-11 px-6 rounded-lg bg-[#7C3AED] text-white text-sm font-semibold cursor-pointer"
        >
          Back to Homepage
        </button>
      </main>
    );
  }

  const catMeta = CATEGORY_MAP[product.category];
  const discount = getDiscountPercent(product);
  const saved = isWishlisted(product.id);
  const reviews = getReviewsForProduct(product.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revTitle.trim() || !revBody.trim()) {
      setRevError('Please add both a review headline and your comments.');
      return;
    }
    setRevError('');
    addReview({
      productId: product.id,
      author: revAuthor.trim() || 'Guest Customer',
      rating: revRating,
      title: revTitle,
      body: revBody,
    });
    setRevTitle('');
    setRevBody('');
    setRevRating(5);
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#64748B] mb-6 flex-wrap">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#7C3AED] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <button
          type="button"
          onClick={() => navigate(`/category/${catMeta.slug}`)}
          className="hover:text-[#7C3AED] cursor-pointer"
        >
          {catMeta.name}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#111827] font-semibold truncate max-w-[260px]">{product.name}</span>
      </nav>

      {/* Main PDP split: Sticky gallery left, contiguous purchase module right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F1F5F9]">
            <MediaVisual
              src={product.image}
              alt={product.imageAlt}
              category={product.category}
              giftCardMeta={product.giftCardMeta}
              visualTint={product.visualTint}
              aspectClass="aspect-[4/3]"
              framing={product.giftCardMeta ? 'center' : FRAMINGS[activeThumb].id}
            />
          </div>

          {!product.giftCardMeta && (
            <div className="grid grid-cols-4 gap-3">
              {FRAMINGS.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveThumb(idx)}
                  className={`rounded-xl overflow-hidden border-2 transition-colors cursor-pointer bg-[#F1F5F9] ${
                    activeThumb === idx
                      ? 'border-[#7C3AED]'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                  aria-label={frame.label}
                >
                  <MediaVisual
                    src={product.image}
                    alt={`${product.name} — ${frame.label}`}
                    category={product.category}
                    visualTint={product.visualTint}
                    aspectClass="aspect-[4/3]"
                    framing={frame.id}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#64748B] flex-wrap">
              <span className="font-bold text-[#7C3AED]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>SKU: <span className="font-mono">{product.sku}</span></span>
              <span aria-hidden="true">·</span>
              <span>{product.condition}</span>
            </div>

            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#111827] leading-tight tracking-[-0.02em]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-2 text-sm text-[#64748B]">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="font-bold text-[#111827] tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="tabular-nums">({product.reviewCount} demo ratings)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="py-4 border-y border-slate-100">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl font-extrabold text-[#111827] tabular-nums">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-base text-slate-400 line-through tabular-nums">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className="text-xs font-bold text-[#7C3AED]">
                    Save {discount}% ({formatCurrency(product.originalPrice - product.price)})
                  </span>
                </>
              )}
            </div>
            <p className="mt-1.5 text-xs text-[#64748B]">
              Illustrative demo pricing (USD).{' '}
              <span
                className={
                  product.stockStatus === 'Low Stock'
                    ? 'text-amber-700 font-semibold'
                    : 'text-emerald-700 font-semibold'
                }
              >
                {product.stockStatus}
                {product.stockStatus === 'Low Stock' ? ` (${product.stockCount} demo units left)` : ''}
              </span>
            </p>
          </div>

          <p className="text-sm text-[#1F2937] leading-relaxed">{product.shortDescription}</p>

          {/* Quantity + CTAs */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#64748B]">Quantity</span>
              <div className="flex items-center border border-slate-300 rounded-lg h-10 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((v) => Math.max(1, v - 1))}
                  className="w-9 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((v) => Math.min(10, v + 1))}
                  className="w-9 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => addToCart(product.id, qty, true)}
                className="flex-1 h-12 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  saved
                    ? 'bg-[#111827] border-[#111827] text-white'
                    : 'border-slate-300 text-slate-600 hover:border-[#8B5CF6] hover:text-[#7C3AED]'
                }`}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(product.id, qty, false);
                navigate('/checkout');
              }}
              className="w-full h-11 rounded-lg bg-[#111827] hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Buy Now (Demo Checkout)
            </button>
          </div>

          {/* Shipping & Returns summary */}
          <div className="pt-4 border-t border-slate-100 space-y-3 text-xs text-[#64748B]">
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#111827]">Shipping Information</p>
                <p className="mt-0.5 leading-relaxed">{product.shippingNote}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#111827]">Returns Policy</p>
                <p className="mt-0.5 leading-relaxed">{product.returnNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Specifications */}
      <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-xl font-extrabold text-[#111827]">Product Overview</h2>
          <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
            {product.description}
          </p>
          <ul className="space-y-2.5 pt-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-[#1F2937]">
                <Check className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-xl font-extrabold text-[#111827] mb-4">Specifications</h2>
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <dl className="divide-y divide-slate-100">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="sm:col-span-5 font-semibold text-[#64748B]">{spec.label}</dt>
                  <dd className="sm:col-span-7 text-[#111827] font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="mt-16 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-[#111827]">Customer Reviews</h2>
            <p className="text-xs text-[#64748B] mt-1">
              Submitted reviews save locally in your browser. Pre-populated entries are labeled as sample demo notes.
            </p>
          </div>

          {reviews.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-sm text-[#64748B]">
              No reviews written for this item yet. Be the first to share your thoughts below.
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-white rounded-xl border border-slate-200/80 p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#64748B] tabular-nums">
                      {rev.createdAt}
                      {rev.isSample ? ' · Sample Note' : ''}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#111827]">{rev.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{rev.body}</p>
                  <p className="text-xs font-semibold text-[#1F2937] pt-1">{rev.author}</p>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Review form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleReviewSubmit}
            className="bg-white rounded-xl border border-slate-200/80 p-6 space-y-4"
          >
            <h3 className="text-base font-bold text-[#111827]">Write a Review</h3>
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">Your Name</label>
              <input
                type="text"
                value={revAuthor}
                onChange={(e) => setRevAuthor(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">Rating</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRevRating(star)}
                    className="p-1 cursor-pointer"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= revRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">Headline</label>
              <input
                type="text"
                value={revTitle}
                onChange={(e) => setRevTitle(e.target.value)}
                placeholder="Summary of your experience"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1">Review</label>
              <textarea
                rows={4}
                value={revBody}
                onChange={(e) => setRevBody(e.target.value)}
                placeholder="Share what stood out about performance, comfort, or build quality."
                className="w-full p-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
              />
            </div>

            {revError && <p className="text-xs text-rose-600 font-medium">{revError}</p>}

            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#111827] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Submit Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-slate-200">
          <h2 className="text-2xl font-extrabold text-[#111827] mb-6">Related {catMeta.name}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-slate-200">
          <h2 className="text-2xl font-extrabold text-[#111827] mb-6">Recently Viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
