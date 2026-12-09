import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { companyInfo } from '../../data/content';

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="w-full h-full relative"
        >
          {/* Video Background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover z-10"
            onLoadedData={(e) => {
              console.log('Video loaded successfully');
              e.target.play().catch(err => console.error('Video autoplay failed:', err));
            }}
            onError={(e) => {
              console.error('Video failed to load:', e);
            }}
          >
            <source src="/videos/home_cover_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 z-20" />
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-20 z-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-burgundy rounded-full blur-3xl" />
        </div>
      </div>

      {/* Content */}
      <div className="container-custom relative z-40 py-32 md:py-36 lg:py-40">
        <div className="max-w-4xl pt-8 md:pt-12 lg:pt-16">
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-black text-white mb-4 md:mb-6 leading-tight"
          >
            {companyInfo.tagline.split(' ').map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-10 max-w-3xl leading-relaxed"
          >
            {companyInfo.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4"
          >
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-base md:text-lg px-8 md:px-10 py-4 md:py-5 shadow-strong text-center"
            >
              Start Your Enquiry
            </motion.a>
            
            <motion.a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#about');
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-8 md:px-10 py-4 md:py-5 text-base md:text-lg font-semibold text-white bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-lg transition-all duration-300 hover:bg-white/20"
            >
              Learn More
            </motion.a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mt-10 md:mt-16 flex flex-wrap items-center gap-4 md:gap-8"
          >
            {/* Prominent GMP Badge */}
            <div className="flex items-center space-x-2 md:space-x-3 bg-primary/20 backdrop-blur-md border-2 border-primary/50 rounded-lg px-4 md:px-6 py-2 md:py-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-base md:text-lg font-bold">✓</span>
              </div>
              <span className="text-white text-sm md:text-base font-bold">GMP Certified</span>
            </div>
            
            <div className="flex items-center space-x-2 text-white/80">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs md:text-sm font-bold">✓</span>
              </div>
              <span className="text-xs md:text-sm font-medium">Quality Controlled</span>
            </div>
            
            <div className="flex items-center space-x-2 text-white/80">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs md:text-sm font-bold">✓</span>
              </div>
              <span className="text-xs md:text-sm font-medium">ISO Standards</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40"
      >
        <motion.button
          onClick={() => scrollToSection('#about')}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center space-y-2 text-white/80 hover:text-white transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-sm font-medium">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
