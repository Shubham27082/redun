import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { companyInfo, navigationLinks } from '../data/content';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    // Handle different href formats
    let targetId = href;
    if (href.startsWith('/#')) {
      targetId = href.substring(1); // Remove the leading /
    }
    
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal text-white relative overflow-hidden">
      {/* Decorative Top Border */}
      <div className="h-1 bg-gradient-to-r from-primary via-burgundy to-champagne" />

      {/* Main Footer Content */}
      <div className="container-custom py-12 lg:py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/images/Logo.png"
                alt="Redun Pharma"
                className="h-24 lg:h-32 w-auto mb-5"
              />
              <p className="text-white/80 leading-relaxed mb-5 max-w-md text-[15px]">
                Specialising in the production and contract development of Active Pharmaceutical Ingredients (APIs) and finished formulations. Founded with the vision to contribute to India's self-reliant pharmaceutical growth.
              </p>
              
              {/* GMP Certification - Prominent Badge */}
              <div className="inline-flex items-center space-x-2.5 bg-primary/15 backdrop-blur-sm border border-primary/30 px-4 py-2.5 rounded-lg hover:bg-primary/20 transition-colors duration-300">
                <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-base font-bold">✓</span>
                </div>
                <span className="text-white text-[15px] font-semibold">GMP Certified</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      // Only prevent default for hash links
                      if (link.href.includes('#')) {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }
                      // Let /blog and other routes navigate normally
                    }}
                    className="text-white/75 hover:text-champagne transition-colors duration-300 inline-block text-[15px] hover:translate-x-1 transform transition-transform"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-start space-x-3 text-white/75 hover:text-champagne transition-colors duration-300 group"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-[15px]">{companyInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email2}`}
                  className="flex items-start space-x-3 text-white/75 hover:text-champagne transition-colors duration-300 group"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-[15px]">{companyInfo.email2}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="flex items-start space-x-3 text-white/75 hover:text-champagne transition-colors duration-300 group"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-[15px]">{companyInfo.phone}</span>
                </a>
              </li>
              <li className="flex items-start space-x-3 text-white/75">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-[15px]">Peenya Industrial Area, Bangalore, India</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-6 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <p className="text-white/60 text-sm">
              © {currentYear} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a 
                href="/#contact" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/#contact');
                }}
                className="text-white/60 hover:text-champagne transition-colors"
              >
                Privacy Policy
              </a>
              <a 
                href="/#contact" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/#contact');
                }}
                className="text-white/60 hover:text-champagne transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -z-0" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-burgundy/5 rounded-full blur-3xl -z-0" />
    </footer>
  );
};

export default Footer;
