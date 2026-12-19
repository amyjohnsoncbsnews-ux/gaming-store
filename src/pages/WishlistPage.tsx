import React from 'react';
import { Heart } from 'lucide-react';
import { getProductById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, navigate } = useStore();
  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 min-h-[65vh]">
      <div className="pb-6 border-b border-slate-200 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">Wishlist</h1>
          <p className="text-sm text-[#64748B] mt-1 tabular-nums">
            {items.length} saved {items.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-4">
            <Heart className="w-7 h-7 text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-[#111827]">No saved items yet</h2>
          <p className="text-sm text-[#64748B] mt-1 max-w-sm">
            Tap the heart icon on any product to keep track of favorites while you compare.
          </p>
          <button
            type="button"
            onClick={() => navigate('/category/gaming-pcs')}
            className="mt-6 h-11 px-6 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold cursor-pointer"
          >
            Explore Gaming PCs
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};
