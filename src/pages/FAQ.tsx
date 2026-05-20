import { useState } from 'react';
import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { faqItems } from '../data/content';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Everything you need to know about our trading education and signal services.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 50}>
                <div className="bg-dark-card rounded-xl border border-gold/10 overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="text-white font-semibold text-lg pr-4">{item.question}</span>
                    <svg 
                      className={`w-6 h-6 text-gold flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-400 leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Disclosure */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="bg-dark-card rounded-2xl p-8 border border-gold/20">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">⚠️</span>
                Risk Disclosure
              </h2>
              <div className="space-y-4 text-gray-400">
                <p>
                  <strong className="text-gold">Important:</strong> Trading forex, CFDs, and other financial instruments 
                  involves substantial risk of loss and is not suitable for all investors. The high degree of leverage 
                  can work against you as well as for you.
                </p>
                <p>
                  Past performance is not indicative of future results. All trading strategies are used at your own risk. 
                  The signals and educational content provided by Apex Capital are for informational purposes only and should 
                  not be construed as financial advice.
                </p>
                <p>
                  You should be aware of all the risks associated with trading and seek advice from an independent financial 
                  advisor if you have any doubts. Only invest money you can afford to lose.
                </p>
                <div className="mt-6 p-4 bg-dark-lighter rounded-lg border border-gold/10">
                  <h3 className="text-white font-semibold mb-2">Key Risk Factors:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-400">
                    <li>Trading involves significant risk of capital loss</li>
                    <li>Past performance does not guarantee future results</li>
                    <li>Market conditions can change rapidly</li>
                    <li>Your trading decisions are your own responsibility</li>
                    <li>You may lose more than your initial investment</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
            <p className="text-gray-400 mb-8">
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            <a href="mailto:support@apexcapital.com" className="btn-gold text-lg px-10 py-4 inline-block">
              Contact Support
            </a>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;