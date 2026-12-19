import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Mail, MapPin, Phone, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const LegalShell: React.FC<{
  title: string;
  subtitle?: string;
  showLastUpdated?: boolean;
  children: React.ReactNode;
}> = ({ title, subtitle, showLastUpdated = true, children }) => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
    <header className="pb-6 border-b border-slate-200">
      <p className="text-xs font-bold tracking-[0.1em] text-[#7C3AED] uppercase">
        NEXPLAY · Sample Demonstration Content
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-[-0.02em]">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-base text-[#64748B]">{subtitle}</p>}
      {showLastUpdated && (
        <p className="mt-3 text-xs text-slate-500">
          Last Updated: {BUSINESS.policyLastUpdated} · Sample content requiring legal review and
          customization before production publication.
        </p>
      )}
    </header>
    <div className="mt-8 space-y-8 text-sm sm:text-[15px] text-[#1F2937] leading-relaxed">
      {children}
    </div>
  </main>
);

const Section: React.FC<{ heading: string; children: React.ReactNode }> = ({
  heading,
  children,
}) => (
  <section className="space-y-2.5">
    <h2 className="text-lg font-bold text-[#111827]">{heading}</h2>
    <div className="space-y-2.5 text-[#334155]">{children}</div>
  </section>
);

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <header className="space-y-4">
        <p className="text-xs font-bold tracking-[0.12em] text-[#7C3AED] uppercase">
          Founded {BUSINESS.founded} · {BUSINESS.headquarters}
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em]">
          About NEXPLAY
        </h1>
        <p className="text-xl font-semibold text-[#334155]">
          Gaming is more than a hobby. It&rsquo;s an experience.
        </p>
      </header>

      <div className="space-y-4 text-base text-[#334155] leading-relaxed">
        <p>
          Welcome to NEXPLAY, your destination for gaming technology, entertainment, and
          next-generation gaming experiences.
        </p>
        <p>
          Founded in 2022, NEXPLAY was created with one simple goal: to make finding the right
          gaming products easier, more enjoyable, and accessible to everyone.
        </p>
        <p>
          We bring together a carefully selected collection of video games, gaming PCs, laptops,
          consoles, gift cards, and gaming chairs in one convenient shopping destination.
        </p>
      </div>

      <div id="mission" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2">
          <h2 className="text-base font-bold text-[#111827]">Our Mission</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Our mission is to provide gamers with quality products, a convenient shopping experience,
            transparent information, and dependable customer support.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2">
          <h2 className="text-base font-bold text-[#111827]">Our Vision</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            We aim to build a trusted destination where casual players, dedicated gamers, and
            technology enthusiasts can discover products that elevate their gaming experiences.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2">
          <h2 className="text-base font-bold text-[#111827]">Our Commitment</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            We believe shopping should be simple. That&rsquo;s why we focus on clear product
            information, easy navigation, transparent policies, and customer-first service.
          </p>
        </div>
      </div>

      <div className="bg-[#111827] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xl font-extrabold tracking-tight">
            NEXPLAY — Your Next Level Starts Here.
          </p>
          <p className="text-sm text-slate-400 mt-1">
            Demonstration brand profile and retail storefront prototype.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/category/games')}
          className="h-11 px-6 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-bold whitespace-nowrap cursor-pointer inline-flex items-center gap-2"
        >
          Shop Catalog
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-bold tracking-[0.12em] text-[#7C3AED] uppercase">
          Support · Demonstration Contact Info
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#111827]">Contact Us</h1>
        <p className="mt-2 text-sm sm:text-base text-[#64748B]">
          Placeholder contact details are shown below for prototype demonstration. Messages submitted
          here display an immediate confirmation without dispatching external email.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          {[
            { icon: MapPin, label: 'Demo Headquarters', value: BUSINESS.address },
            { icon: Mail, label: 'Support Email', value: BUSINESS.supportEmail },
            { icon: Phone, label: 'Demo Phone', value: BUSINESS.phone },
            { icon: Clock, label: 'Business Hours', value: BUSINESS.hours },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-3.5"
              >
                <Icon className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">{item.label}</p>
                  <p className="text-sm font-bold text-[#111827] mt-0.5">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="text-xl font-bold text-[#111827]">Message Received (Demo)</h2>
              <p className="text-sm text-[#64748B] max-w-md mx-auto">
                Thank you, {name || 'there'}. This prototype confirms receipt locally; live email
                delivery to {BUSINESS.supportEmail} is not enabled.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-4 h-10 px-5 rounded-lg bg-[#111827] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-bold text-[#111827]">Send a Message</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] mb-1">Email *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Topic</label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm bg-white outline-none focus:border-[#8B5CF6]"
                >
                  <option>Order Question</option>
                  <option>Product Specification</option>
                  <option>Returns / Damaged Item</option>
                  <option>Gift Card Inquiry</option>
                  <option>General Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <button
                type="submit"
                className="h-11 px-7 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};

const FAQ_ITEMS = [
  {
    q: 'Are prices, stock levels, and checkout live?',
    a: 'No. This website is a working e-commerce prototype using demonstration inventory, illustrative USD pricing, and local browser persistence. No real payment is charged.',
  },
  {
    q: 'What are NEXPLAY’s shipping estimates?',
    a: 'Sample terms: 1–2 business days processing, 3–7 business days standard delivery after dispatch, and 1–3 business days express delivery where available. Eligible orders over $75 qualify for free standard shipping.',
  },
  {
    q: 'Can I return digital gift cards or opened software?',
    a: 'Digital gift cards, redeemed codes, and certain opened software may be excluded from returns where legally permitted and disclosed before purchase.',
  },
  {
    q: 'Which promo codes work in the demo cart?',
    a: 'Try NEXPLAY10 (10% off $50+), LEVELUP15 (15% off $250+), or FREESHIP (free standard shipping).',
  },
  {
    q: 'Where is my account and order history stored?',
    a: 'Your demo account (using salted SHA-256 password hashing), cart, wishlist, reviews, and demo orders are saved locally in this browser’s localStorage.',
  },
];

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <LegalShell title="Frequently Asked Questions" showLastUpdated={false}>
      <div className="divide-y divide-slate-200 bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {FAQ_ITEMS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] cursor-pointer"
                aria-expanded={open}
              >
                <span className="text-sm sm:text-base font-bold text-[#111827]">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    open ? 'rotate-180 text-[#7C3AED]' : ''
                  }`}
                />
              </button>
              {open && (
                <div className="px-6 pb-5 text-sm text-[#64748B] leading-relaxed">{item.a}</div>
              )}
            </div>
          );
        })}
      </div>
    </LegalShell>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <LegalShell title="Privacy Policy">
    <Section heading="Introduction">
      <p>
        NEXPLAY respects your privacy and is committed to protecting the personal information you
        share with us.
      </p>
    </Section>
    <Section heading="Information We Collect">
      <p>
        We may collect names, email addresses, phone numbers, billing addresses, shipping addresses,
        account information, purchase history, customer service communications, and website usage
        information.
      </p>
      <p className="text-xs text-[#64748B]">
        Prototype implementation note: in this demonstration app, account details, carts, wishlists,
        reviews, newsletter entries, and demo orders are stored solely in your browser&rsquo;s
        localStorage rather than transmitted to an external server.
      </p>
    </Section>
    <Section heading="Payment Information">
      <p>
        Payment transactions are processed through authorized payment processors. NEXPLAY does not
        intend to store full payment card numbers or security codes on its servers. This demo
        checkout does not collect card numbers or CVVs.
      </p>
    </Section>
    <Section heading="How We Use Information">
      <p>
        We use personal information to process orders, manage accounts, send order updates, provide
        customer support, improve our website, prevent fraud, and send promotional communications
        where permitted.
      </p>
    </Section>
    <Section heading="Cookies">
      <p>
        Our website may use cookies and similar technologies to maintain shopping carts, remember
        preferences, analyze performance, and improve user experience.
      </p>
    </Section>
    <Section heading="Sharing Information">
      <p>
        Information may be shared with relevant payment processors, shipping companies, hosting
        providers, analytics providers, and customer service platforms when needed to operate our
        services.
      </p>
    </Section>
    <Section heading="Data Security">
      <p>
        We use reasonable administrative, technical, and organizational safeguards to protect
        personal information.
      </p>
    </Section>
    <Section heading="Data Retention">
      <p>
        We retain information for as long as reasonably necessary for operational, legal, accounting,
        and business requirements.
      </p>
    </Section>
    <Section heading="Privacy Rights">
      <p>
        Depending on applicable law, customers may request access, correction, deletion, or a copy
        of their personal information and may have rights to opt out of certain advertising or
        data-sharing practices.
      </p>
    </Section>
    <Section heading="Children's Privacy">
      <p>
        Our website is not intended to knowingly collect personal information from children under 13
        without appropriate parental consent.
      </p>
    </Section>
    <Section heading="Third-Party Services">
      <p>Third-party services have their own privacy policies and practices.</p>
    </Section>
    <Section heading="Policy Changes">
      <p>
        NEXPLAY may update this policy periodically. Changes will be published on this page.
      </p>
    </Section>
    <Section heading="Contact">
      <p>
        NEXPLAY Privacy Department
        <br />
        {BUSINESS.privacyEmail}
        <br />
        {BUSINESS.address}, USA
      </p>
    </Section>
  </LegalShell>
);

export const ShippingPolicyPage: React.FC = () => (
  <LegalShell
    title="Shipping Policy"
    subtitle="All shipping estimates are illustrative and must be verified against actual fulfillment arrangements."
  >
    <Section heading="Order Processing">
      <p>Estimated processing time: 1–2 business days before dispatch.</p>
    </Section>
    <Section heading="Standard Delivery">
      <p>
        Estimated 3–7 business days after dispatch. Eligible physical orders over $
        {BUSINESS.freeShippingThreshold} qualify for free standard shipping in this demonstration.
      </p>
    </Section>
    <Section heading="Express Delivery">
      <p>Estimated 1–3 business days after dispatch, where available.</p>
    </Section>
    <Section heading="Shipping Fees & Tracking">
      <p>
        Shipping fees are calculated during checkout. Tracking details are provided after dispatch.
        If a delivery experiences unexpected delays, customers can contact support at{' '}
        {BUSINESS.supportEmail} for assistance.
      </p>
    </Section>
  </LegalShell>
);

export const ReturnsPolicyPage: React.FC = () => (
  <LegalShell
    title="Returns & Refund Policy"
    subtitle="Sample terms subject to applicable consumer protection laws before production use."
  >
    <Section heading="30-Day Return Window">
      <p>
        Eligible products may be returned within 30 days of delivery provided they satisfy
        applicable return conditions, including original packaging, accessories, and proof of
        purchase where required.
      </p>
    </Section>
    <Section heading="Refund Processing">
      <p>
        Approved refunds are returned to the original payment method. Sample refund processing
        estimate: 5–10 business days after approval.
      </p>
    </Section>
    <Section heading="Exclusions">
      <p>
        Digital gift cards, redeemed codes, and certain opened software may be excluded from returns
        where legally permitted and disclosed before purchase.
      </p>
    </Section>
    <Section heading="Defective, Damaged, or Incorrect Items">
      <p>
        If an order arrives damaged, defective, or incorrect, please contact {BUSINESS.supportEmail}{' '}
        with your order number so our team can assist with a replacement or refund evaluation.
      </p>
    </Section>
  </LegalShell>
);

export const TermsPage: React.FC = () => (
  <LegalShell title="Terms & Conditions">
    {[
      ['1. Acceptance of Terms', 'By accessing this demonstration storefront, you acknowledge these sample terms and conditions are provided for prototype review only.'],
      ['2. Customer Eligibility', 'Users must be of legal age in their jurisdiction or have parental consent to create an account or submit demonstration orders.'],
      ['3. Account Security', 'Customers are responsible for maintaining the confidentiality of their credentials and notifying support of unauthorized activity.'],
      ['4. Product Descriptions', 'Catalog specifications, imagery, and features are illustrative demonstration entries and should be verified before production launch.'],
      ['5. Pricing and Availability', 'All prices (USD), discounts, and stock counts are sample data and subject to correction without prior notice.'],
      ['6. Orders and Payments', 'No live payment gateway is connected. Production deployments must process transactions through PCI-compliant payment providers.'],
      ['7. Shipping and Delivery', 'Delivery windows are estimates only and subject to carrier performance and fulfillment verification.'],
      ['8. Returns and Refunds', 'Returns are governed by the sample Returns & Refund Policy and applicable consumer protection laws.'],
      ['9. Gift Card Terms', 'Sample gift cards are restricted to US accounts and non-refundable once delivered or redeemed where permitted by law.'],
      ['10. Intellectual Property', 'NEXPLAY branding and original layout elements are fictional demonstration materials. Third-party trademarks belong to their respective owners.'],
      ['11. Prohibited Activities', 'Misuse of the website, automated scraping, or interference with service availability is prohibited.'],
      ['12. Limitation of Liability', 'To the extent permitted by law, this demonstration prototype is provided as-is without operational warranty.'],
      ['13. Changes to Terms', 'We may update these terms periodically; revisions appear on this page with an updated date.'],
      ['14. Contact Information', `Questions may be addressed to ${BUSINESS.supportEmail} or ${BUSINESS.address}, USA.`],
    ].map(([title, body]) => (
      <Section key={title} heading={title}>
        <p>{body}</p>
      </Section>
    ))}
  </LegalShell>
);

export const CookiePolicyPage: React.FC = () => (
  <LegalShell title="Cookie Policy">
    <Section heading="How Storage Technologies Are Used">
      <p>
        This demonstration storefront uses browser localStorage to preserve your shopping cart,
        wishlist, recently viewed products, promo code selection, demo account session, and saved
        privacy preferences across page refreshes.
      </p>
    </Section>
    <Section heading="Advertising & Analytics">
      <p>
        No third-party advertising pixels, cross-site trackers, or external analytics scripts are
        enabled in this prototype.
      </p>
    </Section>
  </LegalShell>
);

export const AccessibilityPage: React.FC = () => (
  <LegalShell title="Accessibility Statement">
    <Section heading="Commitment to Inclusive Design">
      <p>
        NEXPLAY strives to maintain WCAG AA contrast ratios, keyboard-navigable controls, visible
        focus rings, descriptive alt text on product photography, and reduced-motion support via{' '}
        <span className="font-mono">prefers-reduced-motion</span>.
      </p>
    </Section>
    <Section heading="Feedback">
      <p>
        If you encounter an accessibility barrier, please contact {BUSINESS.supportEmail} with a
        description of the page and assistive technology used.
      </p>
    </Section>
  </LegalShell>
);

export const DoNotSellPage: React.FC = () => {
  const { doNotSellOptOut, setDoNotSellOptOut } = useStore();
  return (
    <LegalShell title="Do Not Sell or Share My Personal Information">
      <Section heading="Manage Your Preference">
        <p>
          Depending on your state privacy laws, you may direct a business not to sell or share your
          personal information for cross-context behavioral advertising. This prototype does not sell
          personal information to third parties, and your preference below is saved locally in your
          browser.
        </p>
      </Section>
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-bold text-[#111827]">Opt Out of Sale / Sharing</p>
          <p className="text-xs text-[#64748B] mt-0.5">
            Current status: {doNotSellOptOut ? 'Opted Out (Saved Locally)' : 'Default'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDoNotSellOptOut(!doNotSellOptOut)}
          className={`h-10 px-5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            doNotSellOptOut
              ? 'bg-emerald-600 text-white'
              : 'bg-[#111827] hover:bg-[#7C3AED] text-white'
          }`}
        >
          {doNotSellOptOut ? 'Opted Out' : 'Enable Opt-Out'}
        </button>
      </div>
    </LegalShell>
  );
};

export const CareersPage: React.FC = () => (
  <LegalShell
    title="Careers at NEXPLAY"
    subtitle="Demonstration page — no live hiring positions are currently open."
    showLastUpdated={false}
  >
    <p className="text-[#334155]">
      We built the NEXPLAY prototype to showcase a calm, fast, gamer-first shopping experience. For
      future role examples in retail operations, e-commerce engineering, and hardware curation,
      reach out to our fictional headquarters at {BUSINESS.supportEmail}.
    </p>
  </LegalShell>
);

export const StoreInfoPage: React.FC = () => (
  <LegalShell
    title="Store Information"
    subtitle="Fictional headquarters details for demonstration only."
    showLastUpdated={false}
  >
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3 text-sm">
      <p>
        <strong className="text-[#111827]">Business Name:</strong> {BUSINESS.name}
      </p>
      <p>
        <strong className="text-[#111827]">Tagline:</strong> {BUSINESS.tagline}
      </p>
      <p>
        <strong className="text-[#111827]">Founded:</strong> {BUSINESS.founded}
      </p>
      <p>
        <strong className="text-[#111827]">Address (Demo Placeholder):</strong> {BUSINESS.address}
      </p>
      <p>
        <strong className="text-[#111827]">Phone (Demo Placeholder):</strong> {BUSINESS.phone}
      </p>
      <p>
        <strong className="text-[#111827]">Email:</strong> {BUSINESS.supportEmail}
      </p>
      <p>
        <strong className="text-[#111827]">Hours:</strong> {BUSINESS.hours}
      </p>
      <p>
        <strong className="text-[#111827]">Website Placeholder:</strong> {BUSINESS.website}
      </p>
    </div>
  </LegalShell>
);

export const NotFoundPage: React.FC = () => {
  const { navigate } = useStore();
  return (
    <main className="max-w-3xl mx-auto px-4 py-24 text-center min-h-[60vh]">
      <p className="text-sm font-mono font-bold text-[#7C3AED]">404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#111827]">Page Not Found</h1>
      <p className="mt-3 text-sm sm:text-base text-[#64748B]">
        The page you requested does not exist. Jump back to the homepage or explore one of our six
        gaming categories below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="h-10 px-6 rounded-lg bg-[#7C3AED] text-white text-sm font-bold cursor-pointer"
        >
          Homepage
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => navigate(`/category/${cat.slug}`)}
            className="h-10 px-4 rounded-lg bg-white border border-slate-200 text-sm font-medium text-[#1F2937] hover:border-[#8B5CF6] cursor-pointer"
          >
            {cat.name}
          </button>
        ))}
      </div>
    </main>
  );
};
