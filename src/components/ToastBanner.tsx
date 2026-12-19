import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastBanner: React.FC = () => {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  const icon =
    toast.tone === 'error' ? (
      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
    ) : toast.tone === 'info' ? (
      <Info className="w-4 h-4 text-[#38BDF8] shrink-0" />
    ) : (
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
    );

  return (
    <div
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#111827] text-white px-4 py-3 rounded-xl shadow-[0_18px_40px_-10px_rgba(17,24,39,0.45)] flex items-center gap-3 animate-fade-in"
      role="status"
      aria-live="polite"
    >
      {icon}
      <p className="text-sm font-medium leading-snug">{toast.text}</p>
      <button
        type="button"
        onClick={dismissToast}
        className="ml-1 text-slate-400 hover:text-white cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
