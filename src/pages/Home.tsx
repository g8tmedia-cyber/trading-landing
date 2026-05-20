import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { stats, testimonials } from '../data/content';

const Home = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        </div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(rgba(212, 175, 55, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <AnimatedSection animation="fade-up">
                <div className="inline-flex items-center px-4 py-2 bg-gold/10 rounded-full mb-6">
                  <span className="w-2 h-2 bg-gold rounded-full mr-2 animate-pulse" />
                  <span className="text-gold text-sm font-medium">Trusted by 2,500+ traders worldwide</span>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={100}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Master the Markets with{' '}
                  <span className="text-gradient">Institutional Trading</span>{' '}
                  Strategies
                </h1>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={200}>
                <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0">
                  Join the elite trading community that delivers real-time signals, 
                  comprehensive education, and professional-grade tools. Trade with confidence.
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={300}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/pricing" className="btn-gold text-lg px-8 py-4">
                    Start Your Journey
                  </Link>
                  <Link to="/signals" className="btn-outline text-lg px-8 py-4">
                    View Trade History
                  </Link>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fade-up" delay={400}>
                <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified Performance
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    No Hidden Fees
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Cancel Anytime
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Hero Visual */}
            <AnimatedSection animation="slide-right" delay={200}>
              <div className="relative">
                <div className="bg-dark-card rounded-2xl p-6 border border-gold/20">
                  {/* Chart Mockup */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="text-white font-medium">EUR/USD</span>
                    </div>
                    <span className="text-green-400 font-semibold">+67 pips</span>
                  </div>
                  <div className="h-48 bg-dark-lighter rounded-lg flex items-end justify-around px-2 py-4">
                    {[40, 55, 45, 60, 50, 70, 58, 75, 65, 85, 72, 90, 80, 95, 88, 100].map((h, i) => (
                      <div
                        key={i}
                        className="w-4 bg-gradient-to-t from-gold to-gold-light rounded-t-sm"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>Entry: 1.0865</span>
                    <span>Exit: 1.0932</span>
                    <span>R:R 2.3:1</span>
                  </div>
                </div>

                {/* Floating Stats */}
                <div className="absolute -top-4 -right-4 bg-gold text-dark px-4 py-2 rounded-lg font-bold shadow-lg">
                  LIVE
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-dark-lighter border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-gold mb-2">{stat.value}</div>
                  <div className="text-white font-semibold mb-1">{stat.label}</div>
                  <div className="text-gray-500 text-sm">{stat.description}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Why Elite Traders Choose <span className="text-gold">Apex Capital</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                We provide the same institutional-grade education and tools that professional 
                traders use, at a fraction of the cost.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Precision Signals',
                description: 'Real-time trade alerts with exact entry, stop loss, and take profit levels. No vague ideas—just actionable setups.'
              },
              {
                icon: '📚',
                title: 'Structured Education',
                description: 'Comprehensive curriculum from fundamentals to advanced strategies. Learn at your own pace with expert guidance.'
              },
              {
                icon: '🛡️',
                title: 'Risk Management',
                description: 'Master position sizing, proper stop placement, and capital preservation. Protect your account like the pros.'
              },
              {
                icon: '💬',
                title: 'Active Community',
                description: 'Join a community of serious traders. Share ideas, discuss setups, and hold each other accountable.'
              },
              {
                icon: '📊',
                title: 'Performance Tracking',
                description: 'Detailed analytics on your trading. Track progress, identify weaknesses, and celebrate wins.'
              },
              {
                icon: '⚡',
                title: 'Instant Delivery',
                description: 'Signals delivered in real-time via Discord, email, and mobile. Never miss a trade opportunity.'
              },
            ].map((prop, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                <div className="bg-dark-card rounded-xl p-6 border border-gold/10 card-hover h-full">
                  <div className="text-4xl mb-4">{prop.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{prop.title}</h3>
                  <p className="text-gray-400">{prop.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Trusted by Serious Traders
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Real results from real members. Here's what our community has to say.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.id} animation="fade-up" delay={index * 100}>
                <div className="bg-dark-card rounded-xl p-6 border border-gold/10 card-hover">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold text-lg flex-shrink-0">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="text-white font-semibold">{testimonial.name}</h4>
                          <p className="text-gray-500 text-sm">{testimonial.role}</p>
                        </div>
                        {testimonial.result && (
                          <span className="text-gold text-sm font-medium bg-gold/10 px-3 py-1 rounded-full">
                            {testimonial.result}
                          </span>
                        )}
                      </div>
                      <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join 2,500+ traders who have taken control of their financial future. 
              Start with a plan that actually works.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing" className="btn-gold text-lg px-10 py-4">
                View Pricing Plans
              </Link>
              <Link to="/about" className="btn-outline text-lg px-10 py-4">
                Learn More About Us
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Home;