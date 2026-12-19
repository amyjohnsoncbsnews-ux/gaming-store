import React from 'react';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { formatCurrency, getDiscountPercent } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { MediaVisual } from './MediaVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const discount = getDiscountPercent(product);
  const saved = isWishlisted(product.id);
  const outOfStock = product.stockStatus === 'Out of Stock';

  return (
    <article className="group bg-white rounded-xl border border-slate-200/80 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(17,24,39,0.14)] hover:border-slate-300/80">
      {/* Image area */}
      <div className="relative bg-[#F1F5F9]">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.slug}`)}
          className="block w-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
          aria-label={`View ${product.name}`}
        >
          <MediaVisual
            src={product.image}
            alt={product.imageAlt}
            category={product.category}
            giftCardMeta={product.giftCardMeta}
            visualTint={product.visualTint}
            aspectClass="aspect-[4/3]"
            imgClassName="group-hover:scale-[1.04]"
          />
        </button>

        {/* Single subtle discount tag only when on sale */}
        {discount > 0 && (
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#111827] text-white text-[11px] font-bold tracking-tight tabular-nums">
            -{discount}%
          </span>
        )}

        {/* Quick actions (Wishlist & Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
              saved
                ? 'bg-[#111827] border-[#111827] text-white'
                : 'bg-white/95 border-slate-200/80 text-slate-600 hover:text-[#7C3AED] hover:border-[#8B5CF6]'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 rounded-lg bg-white/95 border border-slate-200/80 text-slate-600 hover:text-[#7C3AED] hover:border-[#8B5CF6] flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Clean unboxed metadata row */}
        <div className="flex items-center gap-1.5 text-[12px] text-[#64748B] truncate">
          <span className="font-semibold text-slate-600">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              product.stockStatus === 'Low Stock'
                ? 'text-amber-700 font-medium'
                : product.stockStatus === 'Out of Stock'
                ? 'text-rose-700 font-medium'
                : 'text-emerald-700 font-medium'
            }
          >
            {product.stockStatus}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-1.5 text-[15px] font-semibold text-[#111827] leading-snug line-clamp-2 min-h-[2.6em]">
          <button
            type="button"
            onClick={() => navigate(`/product/${product.slug}`)}
            className="text-left hover:text-[#7C3AED] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-[#64748B]">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
          <span className="font-semibold text-[#1F2937] tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span className="tabular-nums">({product.reviewCount})</span>
        </div>

        {/* Price + Action pinned to bottom */}
        <div className="mt-auto pt-3.5 flex flex-col gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-bold text-[#111827] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToCart(product.id, 1, false)}
            className={`w-full h-10 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              outOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-[#F1F5F9] text-[#111827] group-hover:bg-[#7C3AED] group-hover:text-white hover:!bg-[#6D28D9]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
