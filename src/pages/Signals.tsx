import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { recentSignals } from '../data/content';
import { Link } from 'react-router-dom';

const Signals = () => {
  const winSignals = recentSignals.filter(s => s.status === 'WIN');
  const totalPips = recentSignals.reduce((acc, s) => acc + s.pips, 0);
  const winRate = ((winSignals.length / recentSignals.length) * 100).toFixed(0);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-lighter to-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Real-Time <span className="text-gradient">Trade Signals</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Actionable setups with precise entry, stop loss, and take profit levels. 
                No vague ideas—just institutional-grade trade recommendations.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-dark-lighter border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection animation="fade-up">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gold mb-2">{winRate}%</div>
                <div className="text-white font-semibold mb-1">Win Rate</div>
                <div className="text-gray-500 text-sm">Verified performance</div>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gold mb-2">{totalPips}</div>
                <div className="text-white font-semibold mb-1">Total Pips</div>
                <div className="text-gray-500 text-sm">Last 30 days</div>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fade-up" delay={200}>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gold mb-2">2.3:1</div>
                <div className="text-white font-semibold mb-1">Avg R:R Ratio</div>
                <div className="text-gray-500 text-sm">Risk-to-reward</div>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fade-up" delay={300}>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gold mb-2">5</div>
                <div className="text-white font-semibold mb-1">Weekly Signals</div>
                <div className="text-gray-500 text-sm">Avg opportunities</div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Recent Signals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Recent Trade <span className="text-gold">History</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Every signal is documented with full transparency. Entry, exit, pips gained, 
                and strategy used—complete accountability.
              </p>
            </div>
          </AnimatedSection>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gold/20">
                  <th className="text-left py-4 px-4 text-gold font-semibold">Pair</th>
                  <th className="text-left py-4 px-4 text-gold font-semibold">Type</th>
                  <th className="text-left py-4 px-4 text-gold font-semibold">Entry</th>
                  <th className="text-left py-4 px-4 text-gold font-semibold">Exit</th>
                  <th className="text-left py-4 px-4 text-gold font-semibold">Pips</th>
                  <th className="text-left py-4 px-4 text-gold font-semibold">Status</th>
                  <th className="text-left py-4 px-4 text-gold font-semibold">Strategy</th>
                </tr>
              </thead>
              <tbody>
                {recentSignals.map((signal) => (
                  <AnimatedSection key={signal.id} animation="fade-up" delay={signal.id * 50}>
                    <tr className="border-b border-gold/10 hover:bg-dark-card/50 transition-colors">
                      <td className="py-4 px-4">
                        <span className="text-white font-semibold">{signal.pair}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded text-sm font-medium ${
                          signal.type === 'LONG' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {signal.type}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-300">{signal.entryPrice}</td>
                      <td className="py-4 px-4 text-gray-300">{signal.exitPrice}</td>
                      <td className="py-4 px-4">
                        <span className={`font-bold ${
                          signal.status === 'WIN' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {signal.status === 'WIN' ? '+' : '-'}{signal.pips}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded text-sm font-medium ${
                          signal.status === 'WIN' 
                            ? 'bg-green-500/20 text-green-400' 
                            : signal.status === 'LOSS'
                              ? 'bg-red-500/20 text-red-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {signal.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-400 text-sm">{signal.strategy}</td>
                    </tr>
                  </AnimatedSection>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                How Our <span className="text-gold">Signals Work</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Receive Alert',
                desc: 'Get instant notification via Discord, email, or mobile app with exact entry price and direction.'
              },
              {
                step: '2',
                title: 'Execute Trade',
                desc: 'Enter at the specified price with pre-calculated position size based on your account.'
              },
              {
                step: '3',
                title: 'Manage to Target',
                desc: 'Follow the recommended stop loss and take profit levels. Track progress in real-time.'
              },
            ].map((item, index) => (
              <AnimatedSection key={item.step} animation="fade-up" delay={index * 100}>
                <div className="bg-dark-card rounded-xl p-6 border border-gold/10 text-center h-full">
                  <div className="w-12 h-12 bg-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-dark font-bold text-xl">{item.step}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Signal Detail */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="bg-dark-card rounded-2xl p-8 border border-gold/20">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                    <span className="text-green-400 text-xl">📈</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">EUR/USD LONG</h3>
                    <p className="text-gray-500 text-sm">Breakout Strategy</p>
                  </div>
                </div>
                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full font-semibold">
                  +67 PIPS WIN
                </span>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Entry Price</p>
                  <p className="text-white font-semibold text-xl">1.0865</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Exit Price</p>
                  <p className="text-white font-semibold text-xl">1.0932</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Risk:Reward</p>
                  <p className="text-white font-semibold text-xl">1:2.3</p>
                </div>
              </div>

              <div className="border-t border-gold/10 pt-6">
                <h4 className="text-gold font-semibold mb-3">Trade Rationale</h4>
                <p className="text-gray-300 mb-4">
                  Price broke above key resistance at 1.0850 with strong volume confirmation. 
                  EMA 20 trending above EMA 50, confirming bullish momentum. Pulled back to 
                  retest 1.0865 level as new support—ideal entry point.
                </p>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-500">Entry Time: May 19, 2026 @ 08:30 EST</span>
                  <span className="text-gray-500">Exit Time: May 19, 2026 @ 14:15 EST</span>
                </div>
              </div>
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
              Get Access to All Signals
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join our Pro or Elite plans to receive real-time trade alerts with full 
              rationale and position sizing guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing" className="btn-gold text-lg px-10 py-4">
                View Pricing
              </Link>
              <Link to="/services" className="btn-outline text-lg px-10 py-4">
                Learn More
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Signals;