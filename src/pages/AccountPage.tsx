import React, { useState } from 'react';
import {
  LogOut,
  MapPin,
  Package,
  Trash2,
  User as UserIcon,
  Heart,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { useStore } from '../context/StoreContext';

type AuthMode = 'login' | 'register' | 'forgot';

interface AccountPageProps {
  initialMode?: AuthMode;
  initialTab?: 'profile' | 'orders' | 'addresses';
}

export const AccountPage: React.FC<AccountPageProps> = ({
  initialMode = 'login',
  initialTab = 'profile',
}) => {
  const {
    currentUser,
    registerAccount,
    loginAccount,
    logoutAccount,
    updateProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    orders,
    wishlist,
    navigate,
  } = useStore();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [tab, setTab] = useState<'profile' | 'orders' | 'addresses'>(initialTab);

  // Auth form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [authMsg, setAuthMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Profile fields
  const [profName, setProfName] = useState(currentUser?.fullName || '');
  const [profPhone, setProfPhone] = useState(currentUser?.phone || '');

  // New Address fields
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrName, setAddrName] = useState(currentUser?.fullName || '');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('GA');
  const [addrZip, setAddrZip] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [showAddrForm, setShowAddrForm] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await loginAccount(email, password);
    setBusy(false);
    setAuthMsg({ ok: res.ok, text: res.message });
    if (res.ok) navigate('/account');
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await registerAccount({ fullName, email, phone, password });
    setBusy(false);
    setAuthMsg({ ok: res.ok, text: res.message });
    if (res.ok) navigate('/account');
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg({
      ok: true,
      text: `Demonstration flow: If ${email || 'that address'} were connected to an email service, password reset instructions would be sent.`,
    });
  };

  if (!currentUser) {
    return (
      <main className="max-w-lg mx-auto px-4 py-14 sm:py-20 min-h-[65vh]">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-9 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-[#111827]">
              {mode === 'login'
                ? 'Sign In to NEXPLAY'
                : mode === 'register'
                ? 'Create Demo Account'
                : 'Reset Password'}
            </h1>
            <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
              Demonstration accounts are stored locally in this browser with salted SHA-256 hashing.
            </p>
          </div>

          <div className="flex bg-[#F1F5F9] p-1 rounded-lg text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setAuthMsg(null);
              }}
              className={`flex-1 py-2 rounded-md cursor-pointer transition-colors ${
                mode === 'login' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#64748B]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setAuthMsg(null);
              }}
              className={`flex-1 py-2 rounded-md cursor-pointer transition-colors ${
                mode === 'register' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#64748B]'
              }`}
            >
              Register
            </button>
          </div>

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full h-11 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {busy ? 'Signing in...' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setAuthMsg(null);
                }}
                className="block w-full text-center text-xs font-semibold text-[#7C3AED] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Phone (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">
                  Password (6+ characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full h-11 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {busy ? 'Creating...' : 'Create Account'}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <p className="text-xs text-[#64748B]">
                Enter the email associated with your account to test the demonstration reset prompt.
              </p>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
              />
              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#111827] hover:bg-[#7C3AED] text-white text-sm font-bold cursor-pointer"
              >
                Send Reset Demo Notice
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setAuthMsg(null);
                }}
                className="block w-full text-center text-xs font-semibold text-[#64748B] hover:text-[#111827] cursor-pointer"
              >
                Back to Sign In
              </button>
            </form>
          )}

          {authMsg && (
            <div
              className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
                authMsg.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
              }`}
            >
              {authMsg.ok ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <Info className="w-4 h-4 shrink-0" />
              )}
              <span>{authMsg.text}</span>
            </div>
          )}
        </div>
      </main>
    );
  }

  const userOrders = orders.filter(
    (o) => o.userId === currentUser.id || o.email.toLowerCase() === currentUser.email.toLowerCase()
  );

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      label: addrLabel || 'Home',
      fullName: addrName || currentUser.fullName,
      street: addrStreet,
      city: addrCity,
      state: addrState,
      postalCode: addrZip,
      country: 'United States',
      phone: addrPhone,
    });
    setAddrStreet('');
    setAddrCity('');
    setAddrZip('');
    setAddrPhone('');
    setShowAddrForm(false);
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 min-h-[65vh]">
      <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#7C3AED]">Demo Customer Account</p>
          <h1 className="text-3xl font-extrabold text-[#111827] mt-0.5">
            Welcome, {currentUser.fullName}
          </h1>
          <p className="text-sm text-[#64748B] mt-1">{currentUser.email}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            logoutAccount();
            navigate('/');
          }}
          className="h-10 px-4 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#111827] hover:border-rose-400 hover:text-rose-600 inline-flex items-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 bg-white rounded-xl border border-slate-200/80 p-3 space-y-1">
          {[
            { id: 'profile' as const, label: 'Account Details', icon: UserIcon },
            { id: 'orders' as const, label: `Order History (${userOrders.length})`, icon: Package },
            { id: 'addresses' as const, label: `Saved Addresses (${currentUser.addresses.length})`, icon: MapPin },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`w-full px-3.5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#1F2937] hover:bg-[#F8FAFC]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => navigate('/wishlist')}
            className="w-full px-3.5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2.5 text-[#1F2937] hover:bg-[#F8FAFC] cursor-pointer"
          >
            <Heart className="w-4 h-4" />
            Wishlist ({wishlist.length})
          </button>
        </aside>

        <section className="lg:col-span-9 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8">
          {tab === 'profile' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile({
                  fullName: profName || currentUser.fullName,
                  phone: profPhone,
                });
              }}
              className="space-y-4 max-w-md"
            >
              <h2 className="text-xl font-bold text-[#111827]">Account Details</h2>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Full Name</label>
                <input
                  type="text"
                  value={profName || currentUser.fullName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Email</label>
                <input
                  type="email"
                  value={currentUser.email}
                  disabled
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-[#F8FAFC] text-sm text-slate-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1">Phone</label>
                <input
                  type="tel"
                  value={profPhone}
                  onChange={(e) => setProfPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm outline-none focus:border-[#8B5CF6]"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-6 rounded-lg bg-[#111827] hover:bg-[#7C3AED] text-white text-sm font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#111827]">Order History (Demo)</h2>
              {userOrders.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#64748B]">
                  No demonstration orders found yet for this account.
                </div>
              ) : (
                <div className="space-y-4">
                  {userOrders.map((order) => (
                    <div
                      key={order.orderNumber}
                      className="p-5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#111827] font-mono">
                          {order.orderNumber}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString()} · {order.items.length}{' '}
                          item(s) · {order.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-base font-bold text-[#111827] tabular-nums">
                          {formatCurrency(order.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/track-order?id=${encodeURIComponent(order.orderNumber)}`)
                          }
                          className="h-9 px-4 rounded-lg border border-slate-300 text-xs font-semibold text-[#111827] hover:border-[#8B5CF6] cursor-pointer"
                        >
                          Track
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#111827]">Saved Addresses</h2>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((v) => !v)}
                  className="h-9 px-4 rounded-lg bg-[#7C3AED] text-white text-xs font-semibold cursor-pointer"
                >
                  {showAddrForm ? 'Cancel' : 'Add Address'}
                </button>
              </div>

              {showAddrForm && (
                <form
                  onSubmit={handleSaveAddress}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input
                    required
                    placeholder="Label (e.g. Home)"
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                  />
                  <input
                    required
                    placeholder="Recipient Name"
                    value={addrName}
                    onChange={(e) => setAddrName(e.target.value)}
                    className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                  />
                  <input
                    required
                    placeholder="Street Address"
                    value={addrStreet}
                    onChange={(e) => setAddrStreet(e.target.value)}
                    className="sm:col-span-2 h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                  />
                  <input
                    required
                    placeholder="City"
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      placeholder="State"
                      value={addrState}
                      onChange={(e) => setAddrState(e.target.value)}
                      className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                    <input
                      required
                      placeholder="ZIP"
                      value={addrZip}
                      onChange={(e) => setAddrZip(e.target.value)}
                      className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                  </div>
                  <input
                    placeholder="Phone"
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    className="h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-lg bg-[#111827] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>
              )}

              {currentUser.addresses.length === 0 ? (
                <p className="text-sm text-[#64748B]">No saved addresses yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentUser.addresses.map((addr) => (
                    <div key={addr.id} className="p-4 rounded-xl border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#111827]">
                          {addr.label} {addr.isDefault && '· Default'}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteAddress(addr.id)}
                          className="text-slate-400 hover:text-rose-600 cursor-pointer"
                          aria-label="Delete address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-[#1F2937]">{addr.fullName}</p>
                      <p className="text-xs text-[#64748B]">
                        {addr.street}, {addr.city}, {addr.state} {addr.postalCode}
                      </p>
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-xs font-semibold text-[#7C3AED] hover:underline pt-1 cursor-pointer"
                        >
                          Set as default
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
