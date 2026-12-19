import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { ASSETS } from '../data/business';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { GiftCardArtwork, MediaVisual } from '../components/MediaVisual';

export const HomePage: React.FC = () => {
  const { navigate, subscribeNewsletter } = useStore();
  const [nlEmail, setNlEmail] = useState('');
  const [nlConsent, setNlConsent] = useState(true);
  const [nlStatus, setNlStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const laptops = PRODUCTS.filter((p) => p.category === 'laptops').slice(0, 4);
  const consoles = PRODUCTS.filter((p) => p.category === 'consoles').slice(0, 4);
  const chairs = PRODUCTS.filter((p) => p.category === 'gaming-chairs').slice(0, 4);
  const giftCardsShowcase = PRODUCTS.filter((p) => p.category === 'gift-cards').slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlConsent) {
      setNlStatus({
        ok: false,
        message: 'Please confirm privacy consent before subscribing.',
      });
      return;
    }
    const res = subscribeNewsletter(nlEmail);
    setNlStatus(res);
    if (res.ok) setNlEmail('');
  };

  return (
    <main className="w-full">
      {/* SECTION 3: HERO BANNER */}
      <section className="relative bg-[#111827] overflow-hidden">
        <div className="relative min-h-[500px] lg:min-h-[580px] max-w-[1440px] mx-auto flex items-center">
          <img
            src={ASSETS.heroSetup}
            alt="NEXPLAY dark architectural gaming battlestation with subtle purple and blue lighting"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured gradient scrim for WCAG AA+ readability */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/75 to-[#0B1120]/25"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#38BDF8] uppercase mb-3">
                NEXPLAY Gaming Store · Demo Prototype
              </p>
              <h1 className="text-[clamp(2.5rem,5vw,4.15rem)] font-extrabold text-white leading-[1.06] tracking-[-0.03em] text-balance">
                LEVEL UP YOUR GAME.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-lg">
                Discover powerful gaming PCs, next-generation consoles, premium laptops, and the
                latest games — all in one destination.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/category/games')}
                  className="h-12 px-7 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-bold transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/category/gaming-pcs')}
                  className="h-12 px-7 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold backdrop-blur-sm transition-colors cursor-pointer"
                >
                  Explore Gaming PCs
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SHOP BY CATEGORY (EXACTLY 6) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
              Shop by Category
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
              Six dedicated departments built around every way you play.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => navigate(`/category/${cat.slug}`)}
              className="group bg-white rounded-xl border border-slate-200/80 overflow-hidden text-left flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(17,24,39,0.14)] hover:border-slate-300 cursor-pointer"
            >
              <div className="relative bg-[#F1F5F9]">
                {cat.slug === 'gift-cards' ? (
                  <div className="aspect-[4/3] w-full flex items-center justify-center p-6 bg-gradient-to-br from-[#EEF2FF] via-[#F1F5F9] to-[#E0F2FE]">
                    <div className="w-[82%] max-w-[270px] transition-transform duration-300 group-hover:scale-[1.04]">
                      <GiftCardArtwork
                        meta={{
                          provider: 'NEXPLAY',
                          denomination: 75,
                          accentFrom: '#5B21B6',
                          accentTo: '#38BDF8',
                          badgeText: 'DIGITAL CREDIT',
                          delivery: 'Digital Email Delivery',
                        }}
                        compact
                        className="bg-transparent"
                      />
                    </div>
                  </div>
                ) : (
                  <MediaVisual
                    src={cat.image}
                    alt={`${cat.name} category showcase`}
                    category={cat.slug}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#7C3AED] transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-1 text-sm text-[#64748B] leading-relaxed">
                  {cat.tagline}
                </p>
                <span className="mt-auto pt-4 text-sm font-semibold text-[#7C3AED] inline-flex items-center gap-1.5">
                  Shop Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 5: BEST SELLERS */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
                Best Sellers
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
                Popular hardware, titles, and digital credit from our demonstration catalog.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/category/games')}
              className="text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              Browse Games
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED GAMING PCs BANNER */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="rounded-2xl bg-[#111827] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#38BDF8] uppercase mb-3">
              Featured Gaming PCs
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.02em] leading-[1.1] text-balance">
              POWER YOUR NEXT ADVENTURE.
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-md">
              Experience incredible performance with gaming systems designed for your next level.
              Airflow-tuned towers, liquid cooling, and clean upgrade paths.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigate('/category/gaming-pcs')}
                className="h-12 px-7 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Gaming PCs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 relative min-h-[280px] bg-[#1E293B]">
            <img
              src={ASSETS.gamingPcs}
              alt="Custom tempered-glass gaming PC tower showcase"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* SECTION 7: NEW ARRIVALS */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
                New Arrivals
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
                Freshly added releases, rigs, and accessories across the catalog.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/search?sort=newest')}
              className="text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: GAMING LAPTOPS */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
              Gaming Laptops
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
              High-refresh OLED and QHD+ systems engineered to travel cleanly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/category/laptops')}
            className="text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            Shop Laptops
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {laptops.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* SECTION 9: GAMING CONSOLES */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
                Gaming Consoles
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
                Next-generation PlayStation, Xbox, and Nintendo systems and starter bundles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/category/consoles')}
              className="text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              Shop Consoles
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {consoles.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: GAMING CHAIRS */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em]">
              Gaming Chairs
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
              Supportive woven fabric and ergonomic steel-frame seating for long sessions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/category/gaming-chairs')}
            className="text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            Shop Gaming Chairs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {chairs.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* SECTION 11: GIFT CARDS */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#7C3AED] uppercase mb-2">
                Digital Credit
              </p>
              <h2 className="text-3xl font-extrabold text-[#111827] tracking-[-0.02em] leading-tight">
                Gift Cards for Every Platform.
              </h2>
              <p className="mt-4 text-base text-[#64748B] leading-relaxed">
                Pick PlayStation Store, Xbox, Steam, Nintendo eShop, or NEXPLAY credit with clear
                US regional terms and instant demonstration receipt summaries.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/category/gift-cards')}
                  className="h-11 px-6 rounded-lg bg-[#111827] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Browse Gift Cards</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {giftCardsShowcase.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => navigate(`/product/${card.slug}`)}
                  className="group rounded-xl overflow-hidden border border-slate-200/80 hover:border-[#8B5CF6] transition-all hover:-translate-y-0.5 cursor-pointer bg-[#F1F5F9]"
                  aria-label={card.name}
                >
                  {card.giftCardMeta && (
                    <GiftCardArtwork
                      meta={card.giftCardMeta}
                      compact
                      className="p-4 sm:p-5 group-hover:scale-[1.03] transition-transform"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: NEWSLETTER */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="rounded-2xl bg-[#F1F5F9] border border-slate-200 px-6 sm:px-12 py-12 sm:py-14 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-[-0.02em] text-balance">
            STAY AHEAD OF THE GAME.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] max-w-lg mx-auto">
            Get updates about new releases, exclusive offers, and the latest gaming products.
          </p>

          <form
            onSubmit={handleNewsletter}
            className="mt-7 max-w-md mx-auto flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="email"
              required
              value={nlEmail}
              onChange={(e) => setNlEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 h-12 px-4 rounded-lg bg-white border border-slate-300 text-sm text-[#1F2937] placeholder:text-slate-400 focus:border-[#8B5CF6] outline-none"
            />
            <button
              type="submit"
              className="h-12 px-6 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>

          <label className="mt-4 inline-flex items-start gap-2 text-xs text-[#64748B] max-w-md text-left cursor-pointer">
            <input
              type="checkbox"
              checked={nlConsent}
              onChange={(e) => setNlConsent(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 accent-[#7C3AED]"
            />
            <span>
              I agree to store my email locally for demonstration newsletter updates. See our{' '}
              <button
                type="button"
                onClick={() => navigate('/privacy')}
                className="underline text-[#1F2937] hover:text-[#7C3AED] cursor-pointer"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>

          {nlStatus && (
            <p
              className={`mt-4 text-sm font-medium inline-flex items-center gap-1.5 ${
                nlStatus.ok ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {nlStatus.ok ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{nlStatus.message}</span>
            </p>
          )}
        </div>
      </section>
    </main>
  );
};
