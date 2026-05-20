import { useState } from 'react';
import Layout from '../components/Layout';
import AnimatedSection from '../components/AnimatedSection';
import { socialLinks } from '../data/content';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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
                Get In <span className="text-gradient">Touch</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Have questions? We'd love to hear from you. Our team is here to help 
                you start your trading journey.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <AnimatedSection animation="slide-right">
              <div className="bg-dark-card rounded-2xl p-8 border border-gold/20">
                <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gold/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-4xl">✓</span>
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                    <p className="text-gray-400">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-lighter border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-lighter border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Subject</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark-lighter border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="pricing">Pricing Question</option>
                        <option value="support">Technical Support</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full bg-dark-lighter border border-gold/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <button type="submit" className="btn-gold w-full py-4">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection animation="slide-left" delay={200}>
              <div className="space-y-8">
                <div className="bg-dark-card rounded-xl p-6 border border-gold/10">
                  <h3 className="text-white font-bold text-lg mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span>📧</span>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <a href="mailto:support@apexcapital.com" className="text-gold hover:underline">
                          support@apexcapital.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span>⏰</span>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Support Hours</p>
                        <p className="text-white">Mon-Fri: 8AM - 6PM EST</p>
                        <p className="text-gray-400 text-sm">Response within 24 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span>📍</span>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Headquarters</p>
                        <p className="text-white">Miami, Florida</p>
                        <p className="text-gray-400 text-sm">United States</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-dark-card rounded-xl p-6 border border-gold/10">
                  <h3 className="text-white font-bold text-lg mb-4">Connect With Us</h3>
                  <p className="text-gray-400 mb-4">
                    Join our community for real-time updates, trade discussions, and exclusive content.
                  </p>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        className="w-12 h-12 bg-dark-lighter rounded-lg flex items-center justify-center text-xl hover:bg-gold/20 transition-colors duration-200"
                        title={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="bg-dark-card rounded-xl p-6 border border-gold/10">
                  <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Pricing', path: '/pricing' },
                      { label: 'Services', path: '/services' },
                      { label: 'Signals', path: '/signals' },
                      { label: 'FAQ', path: '/faq' },
                    ].map((link) => (
                      <a
                        key={link.path}
                        href={link.path}
                        className="text-gray-400 hover:text-gold transition-colors py-2"
                      >
                        {link.label} →
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark-lighter">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Trading?
            </h2>
            <p className="text-gray-400 mb-8">
              Check out our pricing plans and find the one that fits your goals.
            </p>
            <a href="/pricing" className="btn-gold text-lg px-10 py-4">
              View Pricing
            </a>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;