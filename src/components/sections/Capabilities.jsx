import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FlaskConical, Factory, Atom, ShieldCheck } from 'lucide-react';
import { capabilities } from '../../data/content';

const iconMap = {
  'flask-conical': FlaskConical,
  'factory': Factory,
  'atom': Atom,
  'shield-check': ShieldCheck,
};

// Map capability images
const capabilityImages = {
  'API Development & Manufacturing': '/images/API Development & Manufacturing1.png',
  'API Manufacturing in Leased Dedicated Separate Facility': '/images/API Manufacturing in Leased Facility.png',
  'R&D & Process Optimisation': '/images/R&D & Process Optimisation.png',
  'Quality Control & Validation': '/images/Quality Control & Validation.png',
};

const Capabilities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="capabilities"
      ref={ref}
      className="relative py-10 md:py-14 lg:py-16 overflow-hidden bg-gradient-to-br from-rose/20 via-ivory to-white"
    >
      {/* Background Lab Image */}
      <div className="absolute top-0 left-0 w-1/3 h-full opacity-10">
        <img src="/images/sourcing-facility.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      {/* Background Pattern on Right */}
      <div className="absolute bottom-0 right-0 w-96 h-96 opacity-10">
        <img src="/images/hero-pharma-manufacturing.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 md:mb-10 lg:mb-12 px-4"
        >
          <div className="inline-block mb-3 md:mb-4">
            <span className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest border-t-2 border-b-2 border-primary py-2 px-4 md:px-6">
              OUR EXPERTISE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4">
            <span className="text-charcoal">Capabilities & </span>
            <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed px-4">
            Delivering research-driven pharmaceutical manufacturing solutions through precision, innovation and uncompromising quality.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 lg:gap-6 max-w-6xl mx-auto mb-6 md:mb-10 lg:mb-12 px-4">
          {capabilities.map((capability, index) => {
            const Icon = iconMap[capability.icon] || FlaskConical;
            const image = capabilityImages[capability.title];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border-2 md:border-4 border-white hover:border-primary/20 transition-all"
              >
                {/* Red left border accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary group-hover:w-2 transition-all" />

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 p-4 md:p-6 lg:p-8">
                  {/* Left Side - Icon and Text */}
                  <div className="flex-1 w-full">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4 lg:mb-6 shadow-lg"
                    >
                      <Icon className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white" strokeWidth={2.5} />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-base md:text-lg lg:text-xl font-bold text-primary mb-2 md:mb-3 leading-tight">
                      {capability.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed text-xs md:text-sm">
                      {capability.description}
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div className="flex-shrink-0 w-full sm:w-32 md:w-40 lg:w-48 h-32 md:h-40 lg:h-48 mt-4 sm:mt-0">
                    <div className="relative w-full h-full rounded-xl md:rounded-2xl overflow-hidden bg-gradient-to-br from-rose/10 to-blush/20">
                      <img
                        src={image}
                        alt={capability.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-lg text-gray-700 mb-6 font-medium">
            Need specialized pharmaceutical manufacturing solutions?
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) {
                const offset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
              }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-burgundy to-primary text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
          >
            Discuss Your Requirements
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1200 120" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="url(#gradient-cap)"
            opacity="0.1"
          />
          <defs>
            <linearGradient id="gradient-cap" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A61925" />
              <stop offset="50%" stopColor="#761A2B" />
              <stop offset="100%" stopColor="#A61925" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Capabilities;
