import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { services } from '../data/content';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Complete <span className="text-gradient">Trading Solutions</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Everything you need to become a successful trader, all in one place. 
                From education to signals to community support.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                <div className="bg-dark-card rounded-xl p-8 border border-gold/10 card-hover h-full flex flex-col">
                  <div className="text-5xl mb-6">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                How We <span className="text-gold">Transform</span> Traders
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Our proven methodology has helped thousands of traders make the leap 
                from amateur to consistently profitable.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Assess', desc: 'Evaluate your current skill level and identify improvement areas' },
              { step: '02', title: 'Learn', desc: 'Master core concepts through structured curriculum and live sessions' },
              { step: '03', title: 'Apply', desc: 'Execute trades with real-time guidance and signal support' },
              { step: '04', title: 'Grow', desc: 'Track progress, refine strategies, and build lasting consistency' },
            ].map((item, index) => (
              <AnimatedSection key={item.step} animation="fade-up" delay={index * 100}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-dark font-bold text-xl">{item.step}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Community Highlight */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-right">
              <div className="bg-dark-card rounded-2xl p-8 border border-gold/20">
                <div className="text-5xl mb-6">👥</div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Join Our Thriving Community
                </h2>
                <p className="text-gray-300 text-lg mb-6">
                  Trading doesn't have to be lonely. Our 2,500+ member community includes 
                  traders from all backgrounds sharing knowledge, setups, and accountability.
                </p>
                <ul className="space-y-3">
                  {[
                    '24/7 trading chat rooms',
                    'Real-time trade sharing',
                    'Expert-led daily analysis',
                    'Member success stories',
                    'Collaborative learning',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="slide-left" delay={200}>
              <div className="space-y-4">
                <div className="bg-dark-lighter rounded-lg p-6 border border-gold/10">
                  <p className="text-gray-300 italic">"The community aspect changed everything for me. Having accountability partners made me a better trader."</p>
                  <p className="text-gold text-sm mt-2">— Marcus Chen, Pro Member</p>
                </div>
                <div className="bg-dark-lighter rounded-lg p-6 border border-gold/10">
                  <p className="text-gray-300 italic">"Daily discussions with experienced traders accelerated my learning by years."</p>
                  <p className="text-gold text-sm mt-2">— Sarah Mitchell, Elite Member</p>
                </div>
                <div className="bg-dark-lighter rounded-lg p-6 border border-gold/10">
                  <p className="text-gray-300 italic">"Best investment I've made in my trading career. The mentorship alone is worth 10x the price."</p>
                  <p className="text-gold text-sm mt-2">— James Rodriguez, Elite Member</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Choose the plan that fits your goals and start your transformation today.
            </p>
            <Link to="/pricing" className="btn-gold text-lg px-10 py-4">
              View Pricing Plans
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Services;