import React, { useEffect, useState } from 'react';
import { Check, Package, Search } from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types/store';

const STAGES: Order['status'][] = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

export const TrackOrderPage: React.FC = () => {
  const { route, orders, findOrderByNumber } = useStore();
  const initialId = route.query.get('id') || '';
  const [query, setQuery] = useState(initialId);
  const [result, setResult] = useState<Order | null | undefined>(
    initialId ? findOrderByNumber(initialId) : undefined
  );

  useEffect(() => {
    const id = route.query.get('id');
    if (id) {
      setQuery(id);
      setResult(findOrderByNumber(id) || null);
    }
  }, [route.query, findOrderByNumber]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findOrderByNumber(query);
    setResult(found || null);
  };

  const activeStageIndex = result ? STAGES.indexOf(result.status) : 0;

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 min-h-[65vh]">
      <h1 className="text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">Track Order</h1>
      <p className="mt-2 text-sm text-[#64748B]">
        Enter your demonstration order number (for example <span className="font-mono">NXP-2026-1234</span>)
        to review its illustrative fulfillment status stored locally in your browser.
      </p>

      <form onSubmit={handleLookup} className="mt-6 flex gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="NXP-2026-XXXX"
            className="w-full h-12 pl-10 pr-4 rounded-lg bg-white border border-slate-300 text-sm font-mono uppercase outline-none focus:border-[#8B5CF6]"
          />
        </div>
        <button
          type="submit"
          className="h-12 px-6 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold cursor-pointer"
        >
          Look Up
        </button>
      </form>

      {orders.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
          <span>Your recent demo orders:</span>
          {orders.slice(0, 4).map((o) => (
            <button
              key={o.orderNumber}
              type="button"
              onClick={() => {
                setQuery(o.orderNumber);
                setResult(o);
              }}
              className="px-2.5 py-1 rounded bg-white border border-slate-200 font-mono text-[#111827] hover:border-[#8B5CF6] cursor-pointer"
            >
              {o.orderNumber}
            </button>
          ))}
        </div>
      )}

      {result === null && (
        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-8 text-center">
          <Package className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h2 className="text-base font-bold text-[#111827]">Order not found</h2>
          <p className="text-sm text-[#64748B] mt-1">
            No locally stored demo order matched &ldquo;{query}&rdquo;. Place a demo order via checkout to
            test live tracking.
          </p>
        </div>
      )}

      {result && (
        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-semibold text-[#7C3AED]">Demonstration Order Status</p>
              <h2 className="text-xl font-extrabold text-[#111827] font-mono mt-0.5">
                {result.orderNumber}
              </h2>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#64748B]">Estimated Delivery</p>
              <p className="text-sm font-semibold text-[#111827]">{result.estimatedDelivery}</p>
            </div>
          </div>

          {/* 4-Stage Timeline */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STAGES.map((stage, idx) => {
              const done = idx <= activeStageIndex;
              return (
                <div key={stage} className="space-y-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      done ? 'bg-[#7C3AED] text-white' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>
                  <p className={`text-xs font-bold ${done ? 'text-[#111827]' : 'text-slate-400'}`}>
                    {stage}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
            <span className="text-[#64748B]">
              {result.items.reduce((s, i) => s + i.quantity, 0)} item(s) · {result.paymentLabel}
            </span>
            <span className="font-bold text-[#111827] tabular-nums">
              {formatCurrency(result.total)}
            </span>
          </div>
        </div>
      )}
    </main>
  );
};
