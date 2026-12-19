import React, { useState } from 'react';
import { Gamepad2, Monitor, Laptop, Gift, Tv, Armchair } from 'lucide-react';
import type { CategorySlug, GiftCardMeta } from '../types/store';

interface MediaVisualProps {
  src?: string;
  alt: string;
  category: CategorySlug;
  giftCardMeta?: GiftCardMeta;
  visualTint?: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  framing?: 'center' | 'zoom' | 'right' | 'left';
}

const CATEGORY_ICON: Record<CategorySlug, React.ReactNode> = {
  games: <Gamepad2 className="w-8 h-8 text-slate-400" />,
  'gaming-pcs': <Monitor className="w-8 h-8 text-slate-400" />,
  laptops: <Laptop className="w-8 h-8 text-slate-400" />,
  'gift-cards': <Gift className="w-8 h-8 text-slate-400" />,
  consoles: <Tv className="w-8 h-8 text-slate-400" />,
  'gaming-chairs': <Armchair className="w-8 h-8 text-slate-400" />,
};

export const GiftCardArtwork: React.FC<{ meta: GiftCardMeta; compact?: boolean; className?: string }> = ({
  meta,
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-[#F1F5F9] overflow-hidden ${className}`}
    >
      <div
        className={`relative w-[82%] max-w-[300px] aspect-[1.6/1] rounded-xl text-white shadow-[0_14px_30px_-10px_rgba(17,24,39,0.28)] overflow-hidden flex flex-col justify-between transition-transform duration-300 ${
          compact ? 'p-3' : 'p-5'
        }`}
        style={{
          background: `linear-gradient(135deg, ${meta.accentFrom} 0%, ${meta.accentTo} 100%)`,
        }}
      >
        {/* Subtle geometric sheen */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 320 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M220 -20 L340 120 L250 220 L130 80 Z" fill="white" fillOpacity="0.25" />
          <circle cx="275" cy="40" r="64" stroke="white" strokeWidth="1.5" fill="none" strokeOpacity="0.5" />
          <circle cx="275" cy="40" r="42" stroke="white" strokeWidth="1" fill="none" strokeOpacity="0.35" />
        </svg>

        <div className="relative z-10 flex items-start justify-between gap-2">
          <div>
            <p className={`font-semibold tracking-[0.14em] text-white/80 ${compact ? 'text-[9px]' : 'text-[10px]'}`}>
              {meta.badgeText}
            </p>
            <p className={`font-bold tracking-tight text-white ${compact ? 'text-sm mt-0.5' : 'text-lg mt-0.5'}`}>
              {meta.provider}
            </p>
          </div>
          <span className={`font-mono font-semibold text-white/95 tabular-nums ${compact ? 'text-base' : 'text-2xl'}`}>
            ${meta.denomination}
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between">
          <span className={`text-white/80 font-medium ${compact ? 'text-[9px]' : 'text-[11px]'}`}>
            Digital Gift Card · US
          </span>
          <span className={`font-mono tracking-[0.18em] text-white/75 ${compact ? 'text-[8px]' : 'text-[10px]'}`}>
            DEMO
          </span>
        </div>
      </div>
    </div>
  );
};

export const MediaVisual: React.FC<MediaVisualProps> = ({
  src,
  alt,
  category,
  giftCardMeta,
  visualTint,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  framing = 'center',
}) => {
  const [failed, setFailed] = useState(false);

  if (giftCardMeta) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden ${className}`}>
        <GiftCardArtwork meta={giftCardMeta} />
      </div>
    );
  }

  const framingClass =
    framing === 'zoom'
      ? 'scale-[1.18] object-center'
      : framing === 'right'
      ? 'scale-[1.12] object-right'
      : framing === 'left'
      ? 'scale-[1.12] object-left'
      : 'object-center';

  return (
    <div className={`relative ${aspectClass} w-full bg-[#F1F5F9] overflow-hidden ${className}`}>
      {!failed && src ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-300 ease-out ${framingClass} ${imgClassName}`}
          />
          {visualTint && (
            <div
              className={`absolute inset-0 bg-gradient-to-tr ${visualTint} pointer-events-none mix-blend-multiply`}
              aria-hidden="true"
            />
          )}
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0] text-slate-500 p-4 text-center">
          {CATEGORY_ICON[category]}
          <span className="text-xs font-medium text-slate-500 line-clamp-2">{alt}</span>
        </div>
      )}
    </div>
  );
};
