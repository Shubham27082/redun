import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { aboutContent, statistics } from '../../data/content';
import { Award, CheckCircle, TrendingUp } from 'lucide-react';

const AnimatedCounter = ({ value, duration = 2000 }) => {
  // Extract the numeric value and check if it has a '+'
  const numericValue = parseInt(value);
  const hasPlus = value.includes('+');
  
  // Start with the actual value if it's not a number
  const [count, setCount] = useState(isNaN(numericValue) ? value : numericValue);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    // If it's not a number, just display it
    if (isNaN(numericValue)) {
      setCount(value);
      return;
    }

    // Animate from 0 to the target value when in view (only once)
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const steps = 50;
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
  }, [isInView, value, duration, hasAnimated, numericValue]);

  return <span ref={ref}>{count}{hasPlus ? '+' : ''}</span>;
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
      className="section-padding bg-gradient-to-br from-white via-ivory to-blush/20 relative overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-rose/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-champagne/15 rounded-full blur-3xl" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(166, 25, 37, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(166, 25, 37, 0.5) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
              <Award className="w-4 h-4" />
              About Us
            </span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-heading font-black text-burgundy mb-4">
            {aboutContent.title}
          </h2>
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto">
            {aboutContent.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full h-full order-2 lg:order-1"
          >
            {/* Main Image Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-strong bg-white">
              <div className="relative overflow-hidden h-[400px] md:h-[500px] lg:h-[550px]">
                <motion.img
                  src={aboutContent.image}
                  alt="Redun Pharma GMP-certified manufacturing facility"
                  className="w-full h-full object-cover object-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Decorative Element - Top Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-champagne to-rose/50 rounded-full blur-xl"
            />
          </motion.div>

          {/* Content Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="order-1 lg:order-2"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-charcoal/80 leading-relaxed mb-12"
            >
              {aboutContent.description}
            </motion.p>

            {/* Statistics Grid - Enhanced */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {statistics.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -8 }}
                  className="group relative bg-gradient-to-br from-white to-ivory/50 backdrop-blur-sm rounded-2xl p-6 border-2 border-rose/20 shadow-soft hover:shadow-strong transition-all duration-300"
                >
                  {/* Hover Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-burgundy/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    {stat.number ? (
                      <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-burgundy mb-3 font-heading">
                        <AnimatedCounter value={stat.number} />
                      </div>
                    ) : (
                      <div className="text-4xl md:text-5xl mb-3">
                        <CheckCircle className="w-10 h-10 text-primary" strokeWidth={2.5} />
                      </div>
                    )}
                    <div className="text-sm md:text-base font-semibold text-charcoal/90 leading-tight">
                      {stat.label}
                    </div>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-3xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
