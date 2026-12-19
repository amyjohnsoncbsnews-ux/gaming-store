import React, { useState } from 'react';
import { CheckCircle2, Info, Lock, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { formatCurrency, getProductById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types/store';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    appliedPromo,
    discountAmount,
    estimatedStandardShipping,
    currentUser,
    placeDemoOrder,
    navigate,
  } = useStore();

  const defaultAddr = currentUser?.addresses.find((a) => a.isDefault) || currentUser?.addresses[0];

  const [customerName, setCustomerName] = useState(
    defaultAddr?.fullName || currentUser?.fullName || ''
  );
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || currentUser?.phone || '');
  const [street, setStreet] = useState(defaultAddr?.street || '');
  const [apartment, setApartment] = useState(defaultAddr?.apartment || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [state, setState] = useState(defaultAddr?.state || 'GA');
  const [postalCode, setPostalCode] = useState(defaultAddr?.postalCode || '');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentChoice, setPaymentChoice] = useState<'demo-card' | 'demo-paypal'>('demo-card');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const hasPhysicalItems = cart.some((i) => {
    const p = getProductById(i.productId);
    return p && p.condition !== 'Digital Code';
  });

  const shippingFee = !hasPhysicalItems
    ? 0
    : deliveryMethod === 'express'
    ? BUSINESS.expressShippingFee
    : estimatedStandardShipping;
  const taxAmount = Number(
    (Math.max(0, cartSubtotal - discountAmount) * BUSINESS.estimatedTaxRate).toFixed(2)
  );
  const total = Number(
    Math.max(0, cartSubtotal - discountAmount + shippingFee + taxAmount).toFixed(2)
  );

  if (confirmedOrder) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-[#7C3AED] uppercase">
                Demonstration Order Recorded
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">
                Order {confirmedOrder.orderNumber} Confirmed
              </h1>
              <p className="text-sm text-[#64748B] mt-1.5">
                Saved locally in your browser for demo testing. No real payment was charged and no
                physical shipment has been dispatched.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-xs text-[#64748B]">Customer</p>
              <p className="font-semibold text-[#111827] mt-0.5">{confirmedOrder.customerName}</p>
              <p className="text-xs text-[#64748B]">{confirmedOrder.email}</p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Delivery Estimate</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {confirmedOrder.estimatedDelivery}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Order Total (Demo)</p>
              <p className="font-bold text-[#111827] mt-0.5 tabular-nums">
                {formatCurrency(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#111827] mb-3">Items Included</h2>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {confirmedOrder.items.map((item) => (
                <li key={item.productId} className="px-4 py-3 flex items-center justify-between gap-4 text-sm bg-white">
                  <div>
                    <p className="font-semibold text-[#111827]">{item.name}</p>
                    <p className="text-xs text-[#64748B]">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold tabular-nums text-[#111827]">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(`/track-order?id=${encodeURIComponent(confirmedOrder.orderNumber)}`)}
              className="h-11 px-6 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <span>Track Demo Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="h-11 px-6 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#111827] hover:border-[#8B5CF6] cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center min-h-[60vh]">
        <h1 className="text-2xl font-extrabold text-[#111827]">No items in checkout</h1>
        <p className="text-sm text-[#64748B] mt-2">
          Add at least one product to your cart before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('/category/games')}
          className="mt-6 h-11 px-6 rounded-lg bg-[#7C3AED] text-white text-sm font-semibold cursor-pointer"
        >
          Browse Catalog
        </button>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    if (hasPhysicalItems && (!street.trim() || !city.trim() || !state.trim() || !postalCode.trim())) {
      setError('Please complete your shipping address for physical items.');
      return;
    }
    setError('');
    const order = placeDemoOrder({
      customerName,
      email,
      shippingAddress: {
        street: street.trim() || 'Digital Delivery',
        apartment: apartment.trim(),
        city: city.trim() || 'Atlanta',
        state: state.trim() || 'GA',
        postalCode: postalCode.trim() || '30303',
        country: 'United States',
        phone: phone.trim(),
      },
      deliveryMethod,
      paymentLabel:
        paymentChoice === 'demo-paypal'
          ? 'PayPal (Demonstration Only — Not Charged)'
          : 'Card Gateway Placeholder (Demonstration Only — No Card Data Collected)',
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
          Demo Checkout
        </h1>
        <div className="mt-3 p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-2.5 text-xs sm:text-sm text-sky-900 max-w-3xl">
          <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <p>
            <strong>Demonstration Notice:</strong> Live payment processing (e.g. Stripe) is not
            connected. This form does <strong>not</strong> ask for or store real card numbers or
            security codes. Submitting records an illustrative demo order locally in your browser.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Customer Information */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
            <h2 className="text-base font-bold text-[#111827]">1. Customer Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (404) 555-0199"
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
            </div>
          </section>

          {/* 2. Shipping Address */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
            <h2 className="text-base font-bold text-[#111827]">2. Shipping Address</h2>
            {!hasPhysicalItems ? (
              <p className="text-sm text-[#64748B]">
                Your cart contains only digital gift cards / codes. No physical street address is
                required.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">Street Address *</label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="100 Demo Plaza"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">Apt / Suite (Optional)</label>
                  <input
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Atlanta"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] mb-1">State *</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="GA"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#64748B] mb-1">ZIP *</label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="30303"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 3. Delivery Method */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3">
            <h2 className="text-base font-bold text-[#111827]">3. Delivery Method</h2>
            {!hasPhysicalItems ? (
              <p className="text-sm text-[#64748B]">
                Instant demonstration receipt summary — $0.00 delivery fee.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    deliveryMethod === 'standard'
                      ? 'border-[#7C3AED] bg-[#8B5CF6]/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#111827]">Standard Shipping</span>
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'standard'}
                      onChange={() => setDeliveryMethod('standard')}
                      className="accent-[#7C3AED]"
                    />
                  </div>
                  <p className="text-xs text-[#64748B] mt-1">Est. 3–7 business days after dispatch</p>
                  <p className="text-sm font-bold text-[#111827] mt-2 tabular-nums">
                    {estimatedStandardShipping === 0
                      ? 'FREE'
                      : formatCurrency(estimatedStandardShipping)}
                  </p>
                </label>

                <label
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    deliveryMethod === 'express'
                      ? 'border-[#7C3AED] bg-[#8B5CF6]/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#111827]">Express Shipping</span>
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'express'}
                      onChange={() => setDeliveryMethod('express')}
                      className="accent-[#7C3AED]"
                    />
                  </div>
                  <p className="text-xs text-[#64748B] mt-1">Est. 1–3 business days after dispatch</p>
                  <p className="text-sm font-bold text-[#111827] mt-2 tabular-nums">
                    {formatCurrency(BUSINESS.expressShippingFee)}
                  </p>
                </label>
              </div>
            )}
          </section>

          {/* 4. Payment Method (Demo Placeholder) */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#111827]">4. Payment Method (Demo)</h2>
              <Lock className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xs text-[#64748B]">
              In production, payments are processed securely by an authorized gateway such as Stripe.
              Select a placeholder option below — no real card input is requested.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label
                className={`p-4 rounded-xl border-2 cursor-pointer ${
                  paymentChoice === 'demo-card'
                    ? 'border-[#7C3AED] bg-[#8B5CF6]/5'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#111827]">
                    Card Processor Placeholder
                  </span>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentChoice === 'demo-card'}
                    onChange={() => setPaymentChoice('demo-card')}
                    className="accent-[#7C3AED]"
                  />
                </div>
                <p className="text-xs text-[#64748B] mt-1">Demo confirmation only</p>
              </label>

              <label
                className={`p-4 rounded-xl border-2 cursor-pointer ${
                  paymentChoice === 'demo-paypal'
                    ? 'border-[#7C3AED] bg-[#8B5CF6]/5'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#111827]">
                    PayPal Placeholder
                  </span>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentChoice === 'demo-paypal'}
                    onChange={() => setPaymentChoice('demo-paypal')}
                    className="accent-[#7C3AED]"
                  />
                </div>
                <p className="text-xs text-[#64748B] mt-1">Demo confirmation only</p>
              </label>
            </div>
          </section>
        </div>

        {/* 5. Order Review & Place Order */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 lg:sticky lg:top-28">
          <h2 className="text-base font-bold text-[#111827]">5. Order Review</h2>

          <ul className="divide-y divide-slate-100 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => {
              const p = getProductById(item.productId);
              if (!p) return null;
              return (
                <li key={item.productId} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#111827] truncate">{p.name}</p>
                    <p className="text-xs text-[#64748B]">Qty {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-[#111827] tabular-nums shrink-0">
                    {formatCurrency(p.price * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <dl className="pt-4 border-t border-slate-100 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Subtotal</dt>
              <dd className="font-semibold tabular-nums">{formatCurrency(cartSubtotal)}</dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Promo ({appliedPromo?.code})</dt>
                <dd className="font-semibold tabular-nums">-{formatCurrency(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Shipping</dt>
              <dd className="font-semibold tabular-nums">
                {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#64748B]">Estimated Tax (demo)</dt>
              <dd className="font-semibold tabular-nums">{formatCurrency(taxAmount)}</dd>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between text-base">
              <dt className="font-bold text-[#111827]">Total</dt>
              <dd className="font-extrabold text-[#111827] tabular-nums">{formatCurrency(total)}</dd>
            </div>
          </dl>

          {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

          <button
            type="submit"
            className="w-full h-12 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            Place Demo Order ({formatCurrency(total)})
          </button>

          <p className="text-[11px] text-[#64748B] text-center leading-relaxed">
            By clicking Place Demo Order, you acknowledge this is a non-binding prototype flow with
            no real charge.
          </p>
        </aside>
      </form>
    </main>
  );
};
