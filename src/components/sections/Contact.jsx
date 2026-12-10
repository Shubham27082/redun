import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Clock, FlaskConical, MessageCircle } from 'lucide-react';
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
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Factory and Laboratory
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-2">
                      {companyInfo.name}
                    </h3>
                    <p className="text-gray-600">
                      Peenya Industrial Area, Bangalore, India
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
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Mail className="w-8 h-8 text-white" />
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
                      className="block text-lg font-bold text-primary hover:underline transition-all"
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
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Phone className="w-8 h-8 text-white" />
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
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <svg 
                      className="w-9 h-9 text-white"
                      viewBox="0 0 24 24" 
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      WHATSAPP
                    </div>
                    <div className="text-xl font-bold text-primary">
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
                className="bg-white rounded-3xl p-8 shadow-xl"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-2">Quick Response Time</h4>
                    <p className="text-gray-600 leading-relaxed">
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
