// Navigation
export interface NavItem {
  label: string;
  path: string;
}

// Testimonial
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  result?: string;
}

// Team Member
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  image: string;
}

// Signal/Trade
export interface TradeSignal {
  id: number;
  pair: string;
  type: 'LONG' | 'SHORT';
  entryPrice: number;
  exitPrice: number;
  entryTime: string;
  exitTime: string;
  pips: number;
  status: 'WIN' | 'LOSS' | 'BREAKEVEN';
  strategy: string;
}

// Pricing Tier
export interface PricingTier {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  buttonText: string;
}

// FAQ Item
export interface FAQItem {
  question: string;
  answer: string;
}

// Service
export interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

// Stat
export interface Stat {
  value: string;
  label: string;
  description?: string;
}

// Social Link
export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}