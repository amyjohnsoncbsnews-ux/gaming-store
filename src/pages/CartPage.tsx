import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { formatCurrency, getProductById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaVisual } from '../components/MediaVisual';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    appliedPromo,
    discountAmount,
    estimatedStandardShipping,
    estimatedTax,
    estimatedTotal,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; message: string } | null>(null);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMsg(res);
    if (res.ok) setPromoInput('');
  };

  if (cart.length === 0) {
    return (
      <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-5">
          <ShoppingBag className="w-7 h-7 text-slate-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-[#111827]">Your Shopping Cart Is Empty</h1>
        <p className="mt-2 text-sm text-[#64748B] max-w-md">
          Explore our six departments to find games, prebuilt gaming PCs, laptops, gift cards,
          consoles, and ergonomic chairs.
        </p>
        <button
          type="button"
          onClick={() => navigate('/category/games')}
          className="mt-7 h-11 px-7 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold transition-colors cursor-pointer"
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 min-h-[65vh]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
            Shopping Cart
          </h1>
          <p className="text-sm text-[#64748B] mt-1 tabular-nums">
            {cart.reduce((s, i) => s + i.quantity, 0)} item(s) · Demonstration cart saved locally
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/category/games')}
          className="text-sm font-semibold text-[#7C3AED] hover:underline cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Items Table */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100">
          {cart.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <div
                key={item.productId}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/product/${product.slug}`)}
                  className="w-28 h-21 rounded-xl overflow-hidden shrink-0 cursor-pointer bg-[#F1F5F9]"
                >
                  <MediaVisual
                    src={product.image}
                    alt={product.imageAlt}
                    category={product.category}
                    giftCardMeta={product.giftCardMeta}
                    aspectClass="aspect-[4/3]"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#64748B]">
                    {product.brand} · {product.condition}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.slug}`)}
                    className="text-base font-bold text-[#111827] hover:text-[#7C3AED] text-left cursor-pointer mt-0.5 line-clamp-2"
                  >
                    {product.name}
                  </button>
                  <p className="text-sm text-[#64748B] mt-1 tabular-nums">
                    Unit price: {formatCurrency(product.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                  <div className="flex items-center border border-slate-300 rounded-lg h-10">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                      className="w-9 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                      aria-label={`Decrease quantity of ${product.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                      className="w-9 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                      aria-label={`Increase quantity of ${product.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[88px]">
                    <p className="text-base font-bold text-[#111827] tabular-nums">
                      {formatCurrency(product.price * item.quantity)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 lg:sticky lg:top-28">
          <h2 className="text-lg font-extrabold text-[#111827]">Order Summary</h2>

          {/* Promo Code */}
          <form onSubmit={handlePromo} className="space-y-2">
            <label htmlFor="promo-code" className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Discount Code (Demo)
            </label>
            <div className="flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="NEXPLAY10"
                className="flex-1 h-10 px-3 rounded-lg border border-slate-300 text-sm uppercase outline-none focus:border-[#8B5CF6]"
              />
              <button
                type="submit"
                className="px-4 h-10 rounded-lg bg-[#111827] hover:bg-[#7C3AED] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Try demo codes: <span className="font-mono text-slate-600">NEXPLAY10</span>,{' '}
              <span className="font-mono text-slate-600">LEVELUP15</span>, or{' '}
              <span className="font-mono text-slate-600">FREESHIP</span>
            </p>
            {promoMsg && (
              <p className={`text-xs font-medium ${promoMsg.ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                {promoMsg.message}
              </p>
            )}
            {appliedPromo && (
              <div className="flex items-center justify-between text-xs bg-[#8B5CF6]/10 text-[#7C3AED] px-3 py-2 rounded-lg font-semibold">
                <span>Applied: {appliedPromo.code}</span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="hover:text-[#111827] cursor-pointer"
                  aria-label="Remove discount code"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </form>

          <dl className="pt-4 border-t border-slate-100 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Subtotal</dt>
              <dd className="font-semibold text-[#111827] tabular-nums">
                {formatCurrency(cartSubtotal)}
              </dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Discount ({appliedPromo?.code})</dt>
                <dd className="font-semibold tabular-nums">-{formatCurrency(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Estimated Shipping</dt>
              <dd className="font-semibold text-[#111827] tabular-nums">
                {estimatedStandardShipping === 0 ? 'FREE' : formatCurrency(estimatedStandardShipping)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#64748B]">
                Estimated Tax ({Math.round(BUSINESS.estimatedTaxRate * 100)}% demo)
              </dt>
              <dd className="font-semibold text-[#111827] tabular-nums">
                {formatCurrency(estimatedTax)}
              </dd>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between text-base">
              <dt className="font-bold text-[#111827]">Total</dt>
              <dd className="font-extrabold text-[#111827] tabular-nums">
                {formatCurrency(estimatedTotal)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="w-full h-12 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-[#64748B] leading-relaxed text-center">
            Free standard shipping applies to eligible orders over ${BUSINESS.freeShippingThreshold}.
            All pricing and taxes shown are illustrative demonstration estimates.
          </p>
        </aside>
      </div>
    </main>
  );
};
