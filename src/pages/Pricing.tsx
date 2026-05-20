import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { pricingTiers } from '../data/content';
import { Link } from 'react-router-dom';

const Pricing = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-40 left-1/2 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Choose Your <span className="text-gradient">Trading Plan</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Transparent pricing with no hidden fees. Cancel anytime. 
                Every plan includes access to our community.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <AnimatedSection key={tier.name} animation="fade-up" delay={index * 100}>
                <div className={`rounded-2xl p-8 h-full flex flex-col relative ${
                  tier.highlighted 
                    ? 'bg-gradient-to-b from-gold/20 to-dark-card border-2 border-gold/40' 
                    : 'bg-dark-card border border-gold/10'
                }`}>
                  {tier.highlighted && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gold text-dark px-4 py-1 rounded-full text-sm font-bold">
                        MOST POPULAR
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{tier.description}</p>
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-bold text-gold">${tier.price}</span>
                      <span className="text-gray-500 ml-2">/{tier.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8 flex-grow">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    to="/contact" 
                    className={`w-full text-center py-4 rounded-lg font-semibold transition-all duration-300 ${
                      tier.highlighted 
                        ? 'bg-gold text-dark hover:bg-gold-light' 
                        : 'border border-gold text-gold hover:bg-gold/10'
                    }`}
                  >
                    {tier.buttonText}
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Features */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Plan <span className="text-gold">Comparison</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gold/20">
                  <th className="text-left py-4 px-4 text-gold font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 text-gold font-semibold">Basic</th>
                  <th className="text-center py-4 px-4 text-gold font-semibold">Pro</th>
                  <th className="text-center py-4 px-4 text-gold font-semibold">Elite</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Weekly Signals', '3', '5', 'Unlimited'],
                  ['Education Modules', 'Basic', 'Full', 'Full + Advanced'],
                  ['Community Access', '✓', '✓', '✓'],
                  ['Live Trading Sessions', '✗', '✓', '✓'],
                  ['Priority Support', '✗', '✓', '✓'],
                  ['Advanced Tools', '✗', '✓', '✓'],
                  ['1-on-1 Mentorship', '✗', '✗', '✓'],
                  ['Personalized Trading Plan', '✗', '✗', '✓'],
                  ['Direct WhatsApp Access', '✗', '✗', '✓'],
                ].map((row, i) => (
                  <AnimatedSection key={i} animation="fade-up" delay={i * 50}>
                    <tr className="border-b border-gold/10">
                      <td className="py-4 px-4 text-gray-300">{row[0]}</td>
                      <td className="py-4 px-4 text-center text-gray-400">{row[1]}</td>
                      <td className="py-4 px-4 text-center text-gray-400">{row[2]}</td>
                      <td className="py-4 px-4 text-center text-gold font-semibold">{row[3]}</td>
                    </tr>
                  </AnimatedSection>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="bg-dark-card rounded-2xl p-8 border border-gold/20">
              <h3 className="text-2xl font-bold text-white mb-6">Common Questions</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-gold font-semibold mb-2">Can I upgrade or downgrade anytime?</h4>
                  <p className="text-gray-400">Yes, you can change your plan at any time. Upgrades take effect immediately, and downgrades apply at the start of your next billing cycle.</p>
                </div>
                <div>
                  <h4 className="text-gold font-semibold mb-2">What's your refund policy?</h4>
                  <p className="text-gray-400">We offer a 7-day money-back guarantee on all plans. If you're not satisfied within the first week, contact us for a full refund—no questions asked.</p>
                </div>
                <div>
                  <h4 className="text-gold font-semibold mb-2">Do you offer team or corporate pricing?</h4>
                  <p className="text-gray-400">Yes, we offer special pricing for teams of 5 or more. Contact us at support@apexcapital.com for custom pricing and feature requirements.</p>
                </div>
              </div>
              <Link to="/faq" className="btn-outline w-full text-center mt-8">
                View All FAQs
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Start Your Trading Journey Today
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of traders who've transformed their approach to the markets.
            </p>
            <Link to="/contact" className="btn-gold text-lg px-10 py-4">
              Get Started
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;