import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Building2, Clock, FlaskConical, MessageCircle } from 'lucide-react';
import { companyInfo } from '../../data/content';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" ref={ref} className="relative py-20 overflow-hidden">
      {/* Background with diagonal split */}
      <div className="absolute inset-0">
        {/* Left side - light pink/rose */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose/30 via-rose/15 to-ivory/50" />
        
        {/* Right side - burgundy diagonal */}
        <div 
          className="absolute top-0 right-0 h-full bg-gradient-to-br from-burgundy via-primary to-burgundy"
          style={{
            width: '55%',
            clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)'
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-6 lg:pr-8"
            >
              {/* Head Office Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-xl"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Factory and Laboratory
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-2">
                      {companyInfo.name}
                    </h3>
                    <p className="text-gray-600 flex items-start gap-2">
                      <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Peenya Industrial Area, Bangalore, India</span>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Email Cards - Both Addresses */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl p-8 shadow-xl"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      EMAIL US
                    </div>
                    <motion.a
                      href={`mailto:${companyInfo.email}`}
                      whileHover={{ scale: 1.02 }}
                      className="block text-lg font-bold text-primary mb-2 hover:underline transition-all"
                    >
                      {companyInfo.email}
                    </motion.a>
                    <motion.a
                      href={`mailto:${companyInfo.email2}`}
                      whileHover={{ scale: 1.02 }}
                      className="block text-base font-semibold text-primary/80 hover:underline transition-all"
                    >
                      {companyInfo.email2}
                    </motion.a>
                  </div>
                </div>
              </motion.div>

              {/* Phone Card */}
              <motion.a
                href={`tel:${companyInfo.phone}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
                className="block bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      CALL / MOBILE
                    </div>
                    <div className="text-xl font-bold text-primary">
                      {companyInfo.phone}
                    </div>
                  </div>
                </div>
              </motion.a>

              {/* WhatsApp Card */}
              <motion.a
                href={`https://wa.me/${companyInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.45 }}
                whileHover={{ scale: 1.02 }}
                className="block bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img 
                      src="/images/whatsapp-icon-design.png" 
                      alt="WhatsApp" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      WHATSAPP
                    </div>
                    <div className="text-xl font-bold text-green-600">
                      {companyInfo.phone}
                    </div>
                  </div>
                </div>
              </motion.a>

              {/* Quick Response Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-r from-burgundy to-primary rounded-3xl p-8 shadow-xl text-white"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Quick Response Time</h4>
                    <p className="text-white/90 leading-relaxed">
                      Our team typically responds within 24 hours during business days.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative lg:pl-8"
            >
              <div className="relative">
                {/* Main Image with border and shadow */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
                    {/* White border effect */}
                    <div className="absolute inset-0 rounded-[3rem] border-[12px] border-white z-10 pointer-events-none" />
                    
                    {/* Image */}
                    <img
                      src="/images/contactus.png"
                      alt="Contact Redun Pharma - Pharmaceutical laboratory"
                      className="w-full h-[650px] object-cover"
                    />
                  </div>
                </motion.div>

                {/* Flask Badge - Bottom Right */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                  className="absolute -bottom-8 -right-8 w-36 h-36 bg-gradient-to-br from-burgundy to-primary rounded-[2rem] flex items-center justify-center shadow-2xl z-20"
                >
                  <FlaskConical className="w-20 h-20 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
