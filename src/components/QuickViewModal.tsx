import React, { useEffect, useState } from 'react';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { CATEGORY_MAP, formatCurrency, getDiscountPercent } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaVisual } from './MediaVisual';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct: product,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigate,
  } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  const discount = getDiscountPercent(product);
  const saved = isWishlisted(product.id);
  const catMeta = CATEGORY_MAP[product.category];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-[#111827]/50 backdrop-blur-[2px]"
        onClick={closeQuickView}
      />
      <div className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-fade-in">
        <button
          type="button"
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-white/90 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image */}
        <div className="bg-[#F1F5F9] flex items-center justify-center">
          <MediaVisual
            src={product.image}
            alt={product.imageAlt}
            category={product.category}
            giftCardMeta={product.giftCardMeta}
            visualTint={product.visualTint}
            aspectClass="aspect-[4/3] md:h-full md:aspect-auto"
          />
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-7 flex flex-col">
          <p className="text-xs font-semibold text-[#64748B]">
            {catMeta.name} · {product.brand} · {product.stockStatus}
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-[#111827] leading-snug pr-6">
            {product.name}
          </h2>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#64748B]">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-[#1F2937] tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="tabular-nums">({product.reviewCount} demo reviews)</span>
          </div>

          <div className="mt-4 flex items-baseline gap-2.5">
            <span className="text-2xl font-bold text-[#111827] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="text-sm text-slate-400 line-through tabular-nums">
                  {formatCurrency(product.originalPrice)}
                </span>
                <span className="text-xs font-semibold text-[#7C3AED]">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Top 3 specs */}
          <dl className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs">
            {product.specs.slice(0, 3).map((s) => (
              <div key={s.label} className="flex justify-between gap-4">
                <dt className="text-slate-500 shrink-0">{s.label}</dt>
                <dd className="text-[#111827] font-medium text-right truncate">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Controls */}
          <div className="mt-auto pt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 rounded-lg h-11">
                <button
                  type="button"
                  onClick={() => setQty((v) => Math.max(1, v - 1))}
                  className="w-9 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((v) => Math.min(10, v + 1))}
                  className="w-9 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, qty, true);
                  closeQuickView();
                }}
                className="flex-1 h-11 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  saved
                    ? 'bg-[#111827] border-[#111827] text-white'
                    : 'border-slate-200 text-slate-600 hover:border-[#8B5CF6] hover:text-[#7C3AED]'
                }`}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                closeQuickView();
                navigate(`/product/${product.slug}`);
              }}
              className="w-full py-2 text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View full product details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
