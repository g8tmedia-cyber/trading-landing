import type { NavItem, Testimonial, TeamMember, TradeSignal, PricingTier, FAQItem, Service, Stat, SocialLink } from '../types';

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Signals', path: '/signals' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export const stats: Stat[] = [
  { value: '2,500+', label: 'Active Members', description: 'Traders trust our guidance daily' },
  { value: '73%', label: 'Win Rate', description: 'Verified trade performance' },
  { value: '$10M+', label: 'Profits Shared', description: 'In documented member gains' },
  { value: '8+', label: 'Years Experience', description: 'Through multiple market cycles' },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Marcus Chen',
    role: 'Professional Trader',
    avatar: 'MC',
    quote: 'The education I received here transformed my trading. I went from consistent losses to profitable months within 90 days. The mentorship is unmatched.',
    result: '+47% returns in 6 months',
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    role: 'Full-Time Trader',
    avatar: 'SM',
    quote: 'Finally found a community that treats trading as a serious craft. The signals are well-researched, and the educational content explains the "why" behind every setup.',
    result: '$12,000 in realized gains',
  },
  {
    id: 3,
    name: 'James Rodriguez',
    role: 'Day Trader',
    avatar: 'JR',
    quote: 'The transparency here is refreshing. Real-time signals with full accountability. No hype, no fake promises—just solid trade execution.',
    result: '312 pips in 30 days',
  },
  {
    id: 4,
    name: 'Elena Kowalski',
    role: 'Swing Trader',
    avatar: 'EK',
    quote: 'Being part of this community has accelerated my learning curve exponentially. The team genuinely cares about member success.',
    result: '2.3:1 reward-to-risk ratio',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'David Sterling',
    role: 'Founder & Lead Analyst',
    bio: 'Former hedge fund manager with 15+ years of institutional trading experience. Specializes in price action and structural market analysis.',
    specialties: ['Price Action', 'Market Structure', 'Institutional Flows'],
    image: 'DS',
  },
  {
    id: 2,
    name: 'Michael Torres',
    role: 'Head of Technical Analysis',
    bio: 'Veteran technical analyst who spent a decade at major banks. Expert in multi-timeframe analysis and advanced chart patterns.',
    specialties: ['Technical Analysis', 'Multi-Timeframe', 'Pattern Recognition'],
    image: 'MT',
  },
  {
    id: 3,
    name: 'Rachel Kim',
    role: 'Risk Management Director',
    bio: 'Former risk consultant for proprietary trading firms. Passionate about teaching sustainable position sizing and capital preservation.',
    specialties: ['Risk Management', 'Position Sizing', 'Psychology'],
    image: 'RK',
  },
  {
    id: 4,
    name: 'Alexander Wright',
    role: 'Senior Market Strategist',
    bio: 'Specializes in macro fundamentals and intermarket analysis. Former strategist at a top-tier investment bank.',
    specialties: ['Macro Analysis', 'Intermarket', 'Fundamental'],
    image: 'AW',
  },
];

export const services: Service[] = [
  {
    icon: '📊',
    title: 'Real-Time Trading Signals',
    description: 'Actionable trade setups with precise entry, stop loss, and take profit levels delivered instantly to your device.',
    features: [
      'Live alerts via Discord & mobile',
      'Detailed trade rationale',
      'Risk-to-reward ratios always displayed',
      'Average 3-5 setups weekly',
    ],
  },
  {
    icon: '🎓',
    title: 'Structured Education Program',
    description: 'Comprehensive curriculum covering everything from market fundamentals to advanced technical strategies.',
    features: [
      'Video lessons & written guides',
      'Weekly live trading sessions',
      'Progress tracking & certifications',
      'Archive of 200+ educational videos',
    ],
  },
  {
    icon: '👥',
    title: 'Elite Mentorship',
    description: 'One-on-one coaching with experienced traders who have navigated all market conditions successfully.',
    features: [
      'Weekly individual sessions',
      'Personalized trade reviews',
      'Custom strategy development',
      'Direct access via WhatsApp',
    ],
  },
  {
    icon: '🛠️',
    title: 'Professional Trading Tools',
    description: 'Access our exclusive suite of trading tools including custom indicators and automated analysis.',
    features: [
      'Custom indicator suite',
      'Trade journal & analytics',
      'Economic calendar integration',
      'Market scanner & alerts',
    ],
  },
  {
    icon: '💬',
    title: 'Active Trading Community',
    description: 'Join a community of serious traders sharing ideas, setups, and accountability in real-time.',
    features: [
      '24/7 trading chat rooms',
      'Expert-led daily discussions',
      'Peer trade reviews',
      'Member-only events',
    ],
  },
  {
    icon: '📈',
    title: 'Performance Analytics',
    description: 'Track your progress with detailed analytics on your trading performance and improvement areas.',
    features: [
      'Detailed performance reports',
      'Win rate by strategy',
      'Drawdown analysis',
      'Monthly performance reviews',
    ],
  },
];

export const recentSignals: TradeSignal[] = [
  { id: 1, pair: 'EUR/USD', type: 'LONG', entryPrice: 1.0865, exitPrice: 1.0932, entryTime: '2026-05-19 08:30', exitTime: '2026-05-19 14:15', pips: 67, status: 'WIN', strategy: 'Breakout' },
  { id: 2, pair: 'GBP/JPY', type: 'SHORT', entryPrice: 198.45, exitPrice: 197.12, entryTime: '2026-05-18 15:00', exitTime: '2026-05-19 09:30', pips: 133, status: 'WIN', strategy: 'Supply & Demand' },
  { id: 3, pair: 'XAU/USD', type: 'LONG', entryPrice: 2340.50, exitPrice: 2352.80, entryTime: '2026-05-18 10:00', exitTime: '2026-05-18 16:45', pips: 123, status: 'WIN', strategy: 'Trend Following' },
  { id: 4, pair: 'USD/CAD', type: 'SHORT', entryPrice: 1.3745, exitPrice: 1.3689, entryTime: '2026-05-17 12:00', exitTime: '2026-05-17 18:00', pips: 56, status: 'WIN', strategy: 'Price Action' },
  { id: 5, pair: 'AUD/USD', type: 'SHORT', entryPrice: 0.6612, exitPrice: 0.6658, entryTime: '2026-05-16 09:00', exitTime: '2026-05-16 15:30', pips: 46, status: 'LOSS', strategy: 'Range Break' },
  { id: 6, pair: 'EUR/GBP', type: 'LONG', entryPrice: 0.8520, exitPrice: 0.8598, entryTime: '2026-05-15 14:00', exitTime: '2026-05-16 10:00', pips: 78, status: 'WIN', strategy: 'Trend Following' },
  { id: 7, pair: 'USD/JPY', type: 'SHORT', entryPrice: 157.85, exitPrice: 156.42, entryTime: '2026-05-15 08:00', exitTime: '2026-05-15 14:30', pips: 143, status: 'WIN', strategy: 'Breakout' },
  { id: 8, pair: 'NZD/USD', type: 'LONG', entryPrice: 0.6085, exitPrice: 0.6112, entryTime: '2026-05-14 11:00', exitTime: '2026-05-14 17:00', pips: 27, status: 'WIN', strategy: 'Support/Resistance' },
];

export const pricingTiers: PricingTier[] = [
  {
    name: 'Basic',
    price: 99,
    period: 'month',
    description: 'Essential tools for new traders ready to learn the craft.',
    features: [
      'Daily trade signals (3/week)',
      'Basic education modules',
      'Access to community chat',
      'Weekly market analysis',
      'Email support',
    ],
    buttonText: 'Start Learning',
  },
  {
    name: 'Pro',
    price: 299,
    period: 'month',
    description: 'Complete package for serious traders committed to growth.',
    features: [
      'Real-time trade signals (5/week)',
      'Full education curriculum',
      'Premium trading community',
      'Daily live trading sessions',
      'Priority support',
      'Advanced tools access',
      'Monthly strategy workshops',
    ],
    highlighted: true,
    buttonText: 'Accelerate Growth',
  },
  {
    name: 'Elite',
    price: 599,
    period: 'month',
    description: 'White-glove experience for traders who demand the best.',
    features: [
      'Unlimited trade signals',
      '1-on-1 mentorship sessions',
      'Personalized trading plan',
      'Direct WhatsApp access',
      'Exclusive arbitrage opportunities',
      'Quarterly performance review',
      'V.I.P. community access',
    ],
    buttonText: 'Achieve Mastery',
  },
];

export const faqItems: FAQItem[] = [
  {
    question: 'What markets do you trade?',
    answer: 'We primarily focus on Foreign Exchange (Forex) and Precious Metals (XAU/USD, XAG/USD). These markets offer the best liquidity, lowest spreads, and around-the-clock trading opportunities suitable for both day trading and swing trading strategies.',
  },
  {
    question: 'Do you guarantee profits?',
    answer: 'No. No legitimate trading education can or should guarantee profits. What we guarantee is structured education, transparent performance tracking, and the same strategies used by professional traders. Your results depend on your execution, risk management, and psychological discipline.',
  },
  {
    question: 'How much capital do I need to start?',
    answer: 'We recommend a minimum of $2,000-$5,000 for Forex trading. This allows for proper position sizing and risk management. Trading with less can lead to overtrading and excessive risk. We will teach you proper capital management regardless of your starting amount.',
  },
  {
    question: 'What is your win rate?',
    answer: 'Our verified win rate across all active signals is approximately 73%. However, we emphasize that win rate alone doesn\'t determine profitability—risk-to-reward ratio matters more. Our average R:R is 2.3:1, meaning our winners significantly outpace our losers.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, all subscriptions can be cancelled at any time with no penalties or hidden fees. Monthly subscriptions continue until the end of the billing period. We believe in earning your business every month through value delivered.',
  },
  {
    question: 'How do I receive trade signals?',
    answer: 'Signals are delivered through multiple channels for redundancy: Discord server (instant), email, and our mobile app push notifications. You choose your preferred method. All signals include entry price, stop loss, take profit, and detailed reasoning.',
  },
  {
    question: 'What time zone are your signals delivered?',
    answer: 'Our analysts are active during New York and London sessions. Signals are primarily delivered between 8:00 AM - 5:00 PM EST (London open to New York close). Some swing opportunities may be identified outside these hours.',
  },
  {
    question: 'Is this suitable for complete beginners?',
    answer: 'Absolutely. Our education program starts from market fundamentals and builds progressively. However, be prepared for a learning curve—legitimate trading education takes time. We recommend starting with our Basic tier and upgrading as you develop competence.',
  },
];

export const socialLinks: SocialLink[] = [
  { name: 'Discord', url: '#', icon: '💬' },
  { name: 'Twitter', url: '#', icon: '𝕏' },
  { name: 'YouTube', url: '#', icon: '📺' },
  { name: 'Instagram', url: '#', icon: '📸' },
];