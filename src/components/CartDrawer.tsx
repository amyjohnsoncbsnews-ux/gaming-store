import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { formatCurrency, getProductById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { MediaVisual } from './MediaVisual';

export const CartDrawer: React.FC = () => {
  const {
    cartDrawerOpen,
    setCartDrawerOpen,
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  const remaining = Math.max(0, BUSINESS.freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / BUSINESS.freeShippingThreshold) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
    >
      <div
        className="fixed inset-0 bg-[#111827]/45 backdrop-blur-[2px]"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-drawer-in">
        {/* Header */}
        <div className="px-6 h-16 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#111827]" />
            <h2 className="text-base font-bold text-[#111827]">
              Your Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="p-2 text-slate-500 hover:text-[#111827] cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#F8FAFC] border-b border-slate-100 shrink-0">
            <p className="text-xs font-medium text-[#1F2937] mb-2">
              {remaining > 0 ? (
                <>
                  Add <span className="font-bold tabular-nums">{formatCurrency(remaining)}</span> more for eligible free standard shipping.
                </>
              ) : (
                <span className="text-emerald-700 font-semibold">
                  Eligible for free standard shipping!
                </span>
              )}
            </p>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#7C3AED] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-slate-400" />
              </div>
              <h3 className="text-base font-bold text-[#111827]">Your cart is empty</h3>
              <p className="text-sm text-[#64748B] mt-1 max-w-[240px]">
                Explore games, gaming PCs, consoles, laptops, gift cards, and chairs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/category/games');
                }}
                className="mt-5 px-5 py-2.5 bg-[#7C3AED] text-white text-sm font-semibold rounded-lg hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.productId} className="py-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setCartDrawerOpen(false);
                        navigate(`/product/${product.slug}`);
                      }}
                      className="w-20 h-16 rounded-lg overflow-hidden shrink-0 cursor-pointer"
                    >
                      <MediaVisual
                        src={product.image}
                        alt={product.imageAlt}
                        category={product.category}
                        giftCardMeta={product.giftCardMeta}
                        aspectClass="w-full h-full"
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          setCartDrawerOpen(false);
                          navigate(`/product/${product.slug}`);
                        }}
                        className="text-sm font-semibold text-[#111827] hover:text-[#7C3AED] line-clamp-1 text-left cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                        {formatCurrency(product.price)} each
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center border border-slate-200 rounded-md h-8">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                            className="w-7 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                            className="w-7 h-full flex items-center justify-center text-slate-600 hover:text-[#111827] cursor-pointer"
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-[#111827] tabular-nums">
                            {formatCurrency(product.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId)}
                            className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-slate-200 bg-[#F8FAFC] space-y-3 shrink-0">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#64748B] font-medium">Subtotal</span>
              <span className="text-lg font-bold text-[#111827] tabular-nums">
                {formatCurrency(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs text-[#64748B]">
              Shipping, promo codes, and illustrative tax are calculated in cart &amp; checkout.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/cart');
                }}
                className="h-11 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#111827] hover:border-[#8B5CF6] transition-colors cursor-pointer"
              >
                View Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/checkout');
                }}
                className="h-11 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
