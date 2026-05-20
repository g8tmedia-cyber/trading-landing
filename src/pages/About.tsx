import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { teamMembers, stats } from '../data/content';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Trading <span className="text-gradient">Excellence</span> Since 2018
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Founded by institutional traders who believed that professional-grade education 
                and transparent mentorship should be accessible to every serious trader.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-right">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Our Trading <span className="text-gold">Philosophy</span>
              </h2>
              <div className="space-y-6">
                <p className="text-gray-300 text-lg">
                  We believe trading is not about预测市场—it's about understanding probability, 
                  managing risk, and executing with discipline. Markets are unpredictable, 
                  but your response to them can be consistent.
                </p>
                <p className="text-gray-400">
                  Our approach combines price action analysis, market structure recognition, 
                  and strict risk management principles. We don't chase hot tips or promise 
                  overnight riches. We build traders who can withstand any market condition.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    { title: 'Transparency', desc: 'Full trade disclosure, no hidden agendas' },
                    { title: 'Education', desc: 'Teach the why, not just the what' },
                    { title: 'Community', desc: 'Traders lifting each other up' },
                    { title: 'Results', desc: 'Verified performance, accountable outcomes' },
                  ].map((item, i) => (
                    <div key={i} className="bg-dark-card rounded-lg p-4 border border-gold/10">
                      <h3 className="text-gold font-semibold mb-1">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="slide-left" delay={200}>
              <div className="bg-dark-card rounded-2xl p-8 border border-gold/20">
                <h3 className="text-white font-bold text-xl mb-6">Core Principles</h3>
                <div className="space-y-4">
                  {[
                    { num: '01', title: 'Capital Preservation', desc: 'Protect your capital at all costs. No trade is worth blowing your account.' },
                    { num: '02', title: 'Defined Risk', desc: 'Every position has a maximum loss predetermined before entry. No exceptions.' },
                    { num: '03', title: 'Patient Execution', desc: 'Wait for high-probability setups. Quality over quantity in every timeframe.' },
                    { num: '04', title: 'Continuous Learning', desc: 'Markets evolve. Your education should never stop.' },
                  ].map((item) => (
                    <div key={item.num} className="flex items-start gap-4">
                      <span className="text-gold font-bold text-lg">{item.num}</span>
                      <div>
                        <h4 className="text-white font-semibold">{item.title}</h4>
                        <p className="text-gray-400 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-gold/10">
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

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Meet Our <span className="text-gold">Expert Team</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Our team combines decades of institutional trading experience with a passion 
                for teaching the next generation of successful traders.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <AnimatedSection key={member.id} animation="fade-up" delay={index * 100}>
                <div className="bg-dark-card rounded-xl p-6 border border-gold/10 card-hover h-full">
                  <div className="w-20 h-20 bg-gold/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gold text-2xl font-bold">{member.image}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg text-center mb-1">{member.name}</h3>
                  <p className="text-gold text-sm text-center mb-4">{member.role}</p>
                  <p className="text-gray-400 text-sm text-center mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.specialties.map((s) => (
                      <span key={s} className="text-xs bg-dark px-2 py-1 rounded border border-gold/20 text-gray-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Legitimacy */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: '✓',
                title: 'Verified Results',
                desc: 'Every signal is documented with entry/exit times and prices. No manipulation, no selective reporting.'
              },
              {
                icon: '🔒',
                title: 'Secure Operations',
                desc: 'SSL encrypted payments, GDPR compliant data handling, and transparent billing with no hidden fees.'
              },
              {
                icon: '⭐',
                title: 'Industry Recognition',
                desc: 'Featured in Bloomberg, Investopedia, and TradingView as a top-tier educational resource.'
              },
            ].map((item, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                <div className="bg-dark-card rounded-xl p-6 border border-gold/10 text-center h-full">
                  <div className="w-16 h-16 bg-gold/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gold text-2xl font-bold">{item.icon}</span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Start your journey with a plan that actually works. Learn from traders who've 
              been where you want to go.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services" className="btn-gold text-lg px-10 py-4">
                Explore Our Services
              </Link>
              <Link to="/pricing" className="btn-outline text-lg px-10 py-4">
                View Pricing
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default About;