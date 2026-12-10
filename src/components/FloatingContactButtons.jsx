import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/content';

const FloatingContactButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Call Button */}
      <motion.a
        href={`tel:${companyInfo.phone}`}
        aria-label="Call Redun Pharma"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary to-burgundy rounded-full flex items-center justify-center shadow-strong hover:shadow-2xl transition-all duration-300"
      >
        {/* Pulse Animation Ring */}
        <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
        
        {/* Icon */}
        <Phone className="w-6 h-6 md:w-7 md:h-7 text-white relative z-10 group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-charcoal text-white text-sm font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Call Redun Pharma
        </span>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${companyInfo.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Redun Pharma on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-strong hover:shadow-2xl transition-all duration-300"
      >
        {/* Pulse Animation Ring */}
        <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" />
        
        {/* WhatsApp Icon - Using custom image */}
        <div className="w-11 h-11 md:w-12 md:h-12 relative z-10 group-hover:rotate-12 transition-transform duration-300">
          <img 
            src="/images/whatsapp-icon-design.png" 
            alt="WhatsApp" 
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-charcoal text-white text-sm font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat on WhatsApp
        </span>
      </motion.a>
    </div>
  );
};

export default FloatingContactButtons;
