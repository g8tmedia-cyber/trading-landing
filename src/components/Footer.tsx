import { Link } from 'react-router-dom';
import { navItems, socialLinks } from '../data/content';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-lighter border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
                <span className="text-dark font-bold text-xl">AP</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Apex<span className="text-gold">Capital</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md mb-6">
              Elite trading education and professional-grade signals for serious traders. 
              Trade with confidence using institutional strategies and risk management.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-dark-card rounded-lg flex items-center justify-center text-lg hover:bg-gold/20 transition-colors duration-200"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Email</span>
                <a href="mailto:support@apexcapital.com" className="hover:text-gold transition-colors">
                  support@apexcapital.com
                </a>
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Hours</span>
                <span>Mon-Fri: 8AM - 6PM EST</span>
              </li>
              <li>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Response Time</span>
                <span>Within 24 hours</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gold/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear} Apex Capital Trading Group. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-gold transition-colors">Risk Disclosure</a>
            </div>
          </div>
          <p className="text-gray-600 text-xs text-center mt-6">
            <strong>Risk Warning:</strong> Trading forex and CFDs involves substantial risk of loss and is not suitable for all investors. 
            Past performance is not indicative of future results. Only invest money you can afford to lose.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;