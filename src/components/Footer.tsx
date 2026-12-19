import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './Header';

interface FooterGroupProps {
  title: string;
  children: React.ReactNode;
}

const FooterGroup: React.FC<FooterGroupProps> = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 md:border-none py-3 md:py-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full md:pointer-events-none flex items-center justify-between text-left cursor-pointer md:cursor-default"
        aria-expanded={open}
      >
        <h3 className="text-xs font-bold tracking-[0.08em] text-white uppercase">
          {title}
        </h3>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 md:hidden transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div className={`${open ? 'block' : 'hidden'} md:block mt-3`}>{children}</div>
    </div>
  );
};

export const Footer: React.FC = () => {
  const { navigate, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setFeedback(res);
    if (res.ok) setEmail('');
  };

  const linkClass =
    'block text-sm text-slate-300 hover:text-white transition-colors py-1 text-left cursor-pointer';

  return (
    <footer className="bg-[#111827] text-slate-300">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Main 5-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Column 1: SHOP */}
          <div className="lg:col-span-2">
            <FooterGroup title="Shop">
              <ul className="space-y-0.5">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => navigate(`/category/${cat.slug}`)}
                      className={linkClass}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </FooterGroup>
          </div>

          {/* Column 2: CUSTOMER SERVICE */}
          <div className="lg:col-span-2">
            <FooterGroup title="Customer Service">
              <ul className="space-y-0.5">
                <li>
                  <button type="button" onClick={() => navigate('/contact')} className={linkClass}>
                    Contact Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/faq')} className={linkClass}>
                    FAQs
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/track-order')} className={linkClass}>
                    Track Order
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/shipping')} className={linkClass}>
                    Shipping Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/returns')} className={linkClass}>
                    Returns &amp; Refunds
                  </button>
                </li>
              </ul>
            </FooterGroup>
          </div>

          {/* Column 3: COMPANY */}
          <div className="lg:col-span-2">
            <FooterGroup title="Company">
              <ul className="space-y-0.5">
                <li>
                  <button type="button" onClick={() => navigate('/about')} className={linkClass}>
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/about#mission')} className={linkClass}>
                    Our Mission
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/careers')} className={linkClass}>
                    Careers
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/store-info')} className={linkClass}>
                    Store Information
                  </button>
                </li>
              </ul>
            </FooterGroup>
          </div>

          {/* Column 4: LEGAL */}
          <div className="lg:col-span-3">
            <FooterGroup title="Legal">
              <ul className="space-y-0.5">
                <li>
                  <button type="button" onClick={() => navigate('/privacy')} className={linkClass}>
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/terms')} className={linkClass}>
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/cookies')} className={linkClass}>
                    Cookie Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/accessibility')} className={linkClass}>
                    Accessibility
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/do-not-sell')} className={linkClass}>
                    Do Not Sell or Share My Personal Information
                  </button>
                </li>
              </ul>
            </FooterGroup>
          </div>

          {/* Column 5: NEWSLETTER */}
          <div className="lg:col-span-3 pt-4 md:pt-0">
            <h3 className="text-xs font-bold tracking-[0.08em] text-white uppercase mb-3">
              Newsletter
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Product drops, restock alerts, and seasonal hardware offers (demo subscription).
            </p>
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for newsletter"
                className="w-full h-10 px-3.5 rounded-lg bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:border-[#8B5CF6] focus:bg-white/15 outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full h-10 rounded-lg bg-[#7C3AED] hover:bg-[#8B5CF6] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {feedback && (
              <p
                className={`mt-2.5 text-xs flex items-start gap-1.5 ${
                  feedback.ok ? 'text-sky-300' : 'text-rose-300'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                )}
                <span>{feedback.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Brand & Demo disclosure row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <BrandLogo dark onClick={() => navigate('/')} />
            <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
              {BUSINESS.footerLocation} {BUSINESS.address} · {BUSINESS.supportEmail} · Demonstration
              storefront only: inventory, prices, orders, and business details are illustrative
              sample data stored locally in your browser. Live payment processing and external
              social accounts are not connected.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 text-xs text-slate-400 shrink-0">
            <p className="text-slate-300 font-medium">{BUSINESS.copyright}</p>
            <p>Demo Prototype · USD ($) · United States</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
