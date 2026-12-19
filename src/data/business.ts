import type { PromoCodeDef } from '../types/store';
import heroSetupImg from '../assets/images/nexplay_hero_setup_1797699074527.jpg';
import gamesImg from '../assets/images/cat_games_showcase_1797699073915.jpg';
import gamingPcsImg from '../assets/images/cat_gaming_pc_tower_1797699075754.jpg';
import laptopsImg from '../assets/images/cat_gaming_laptop_1797699075813.jpg';
import consolesImg from '../assets/images/cat_console_setup_1797699075375.jpg';
import gamingChairsImg from '../assets/images/cat_gaming_chair_1797699076410.jpg';

export const BUSINESS = {
  name: 'NEXPLAY',
  tagline: 'Your Next Level Starts Here.',
  founded: 2022,
  headquarters: 'Atlanta, Georgia, USA',
  address: '100 Demo Plaza, Atlanta, GA 30303',
  country: 'United States',
  currency: 'USD',
  currencySymbol: '$',
  supportEmail: 'support@nexplay.example',
  privacyEmail: 'privacy@nexplay.example',
  phone: '+1 (404) 555-0148',
  hours: 'Monday–Friday, 9 AM–6 PM EST',
  website: 'www.nexplay.example',
  freeShippingThreshold: 75,
  standardShippingFee: 6.99,
  expressShippingFee: 19.99,
  estimatedTaxRate: 0.08,
  copyright: '© 2026 NEXPLAY. All rights reserved.',
  footerLocation: 'NEXPLAY — Atlanta, Georgia, USA.',
  policyLastUpdated: 'December 19, 2026',
} as const;

export const PROMO_CODES: PromoCodeDef[] = [
  {
    code: 'NEXPLAY10',
    description: '10% off eligible orders of $50 or more (demo code)',
    type: 'percent',
    value: 10,
    minSubtotal: 50,
  },
  {
    code: 'LEVELUP15',
    description: '15% off eligible orders of $250 or more (demo code)',
    type: 'percent',
    value: 15,
    minSubtotal: 250,
  },
  {
    code: 'FREESHIP',
    description: 'Free standard shipping on any order (demo code)',
    type: 'shipping',
    value: 0,
    minSubtotal: 0,
  },
];

export const ASSETS = {
  heroSetup: heroSetupImg,
  games: gamesImg,
  gamingPcs: gamingPcsImg,
  laptops: laptopsImg,
  consoles: consolesImg,
  gamingChairs: gamingChairsImg,
} as const;
