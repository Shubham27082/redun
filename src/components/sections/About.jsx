import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { aboutContent, statistics } from '../../data/content';

const AnimatedCounter = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(value.replace('+', '')); // Start with actual value
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const numericValue = parseInt(value);
      if (isNaN(numericValue)) {
        setCount(value.replace('+', ''));
        return;
      }

      const steps = 60;
      const increment = numericValue / steps;
      const stepDuration = duration / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration, hasAnimated]);

  return <span ref={ref}>{count}{value.includes('+') ? '+' : ''}</span>;
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding bg-gradient-to-br from-ivory via-white to-rose/30 relative overflow-hidden"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 bg-pattern-dots opacity-30" />
      
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose/20 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-champagne/20 rounded-full blur-3xl -z-0" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="img-zoom-container rounded-2xl shadow-strong overflow-hidden">
              <motion.img
                src={aboutContent.image}
                alt="Redun Pharma GMP-certified manufacturing facility"
                className="img-zoom w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-primary to-burgundy text-white p-6 rounded-2xl shadow-strong"
            >
              <div className="text-4xl font-bold mb-1">2011</div>
              <div className="text-sm font-medium opacity-90">Established</div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-heading font-black text-burgundy mb-4 leading-tight"
            >
              {aboutContent.title}
            </motion.h2>

            <motion.h3
              variants={itemVariants}
              className="text-2xl font-semibold text-charcoal mb-6"
            >
              {aboutContent.subtitle}
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-lg text-charcoal/80 leading-relaxed mb-10"
            >
              {aboutContent.description}
            </motion.p>

            {/* Statistics Grid */}
            <motion.div
              variants={containerVariants}
              className="grid sm:grid-cols-2 gap-6"
            >
              {statistics.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-rose/30 shadow-soft hover:shadow-medium transition-all duration-300"
                >
                  {stat.number ? (
                    <div className="text-4xl font-bold text-primary mb-2 font-heading">
                      <AnimatedCounter value={stat.number} />
                    </div>
                  ) : (
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.icon}
                    </div>
                  )}
                  <div className="text-sm font-medium text-charcoal leading-snug">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
