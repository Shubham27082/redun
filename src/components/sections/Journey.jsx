import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, ShieldCheck, FlaskConical } from 'lucide-react';
import { journey } from '../../data/content';

const iconMap = {
  'building': Building2,
  'shield-check': ShieldCheck,
  'flask': FlaskConical,
};

// Image mapping for each milestone
const milestoneImages = {
  '2011': '/images/home2.jpg',
  '2024': '/images/sourcing-facility.jpg',
  '2025': '/images/about-facility.jpg',
};

const Journey = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="journey"
      ref={ref}
      className="relative py-20 overflow-hidden bg-gradient-to-br from-rose/20 via-ivory to-white"
    >
      {/* Background molecular pattern */}
      <div className="absolute top-0 left-0 w-96 h-96 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="50" cy="50" r="8" fill="#A61925" />
          <circle cx="100" cy="30" r="6" fill="#A61925" />
          <circle cx="150" cy="60" r="8" fill="#A61925" />
          <circle cx="80" cy="90" r="6" fill="#A61925" />
          <line x1="50" y1="50" x2="100" y2="30" stroke="#A61925" strokeWidth="2" />
          <line x1="100" y1="30" x2="150" y2="60" stroke="#A61925" strokeWidth="2" />
          <line x1="50" y1="50" x2="80" y2="90" stroke="#A61925" strokeWidth="2" />
        </svg>
      </div>

      {/* Background lab image on right */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
        <img src="/images/hero-pharma-manufacturing.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-sm font-bold text-primary uppercase tracking-widest border-t-2 border-b-2 border-primary py-2 px-6">
              OUR JOURNEY
            </span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-charcoal">Our </span>
            <span className="text-primary">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building Excellence Through Innovation & Compliance
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-7xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-0.5 bg-primary/30" />

          {/* Timeline Items */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {journey.milestones.map((milestone, index) => {
              const Icon = iconMap[milestone.icon] || FlaskConical;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Timeline Dot with Line */}
                  <div className="hidden lg:flex absolute top-32 left-1/2 -translate-x-1/2 flex-col items-center z-20">
                    <div className="w-5 h-5 bg-primary rounded-full border-4 border-white shadow-lg" />
                    {index < journey.milestones.length - 1 && (
                      <div className="w-0.5 h-8 bg-primary/30 mt-2" />
                    )}
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white/95 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border-4 border-white hover:border-primary/20 transition-all"
                  >
                    {/* Image Section */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={milestoneImages[milestone.year]}
                        alt={milestone.title}
                        className="w-full h-full object-cover"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      
                      {/* Icon Badge */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: index * 0.2 + 0.4, type: "spring" }}
                        className="absolute top-4 left-4 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg"
                      >
                        <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                      </motion.div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      {/* Year Badge */}
                      <div className="inline-block bg-primary rounded-full px-6 py-2 mb-4 shadow-md">
                        <span className="text-2xl font-bold text-white">
                          {milestone.year}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-burgundy mb-3 leading-tight">
                        {milestone.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
            
            {/* Button positioned to the right of the second card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1, duration: 0.6 }}
              className="hidden lg:flex items-center justify-center self-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-burgundy to-primary text-white px-8 py-4 rounded-full text-base font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-3"
              >
                <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                Continuing Our Innovation Journey
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Mobile Button - Below cards on mobile/tablet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="lg:hidden mt-12 flex justify-center px-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-burgundy to-primary text-white px-8 py-4 rounded-full text-base font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-3"
          >
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
            Continuing Our Innovation Journey
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <svg viewBox="0 0 1200 120" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="url(#gradient)"
            opacity="0.1"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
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

export default Journey;
