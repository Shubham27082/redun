import { motion } from 'framer-motion';

const WaveDivider = ({ 
  position = 'bottom', 
  color = 'white',
  flipVertical = false,
  opacity = 1 
}) => {
  const positionClass = position === 'top' ? 'top-0' : 'bottom-0';
  const transform = flipVertical ? 'scaleY(-1)' : 'scaleY(1)';

  return (
    <div 
      className={`absolute ${positionClass} left-0 w-full overflow-hidden leading-none pointer-events-none`}
      style={{ opacity }}
    >
      <svg
        className="relative block w-full"
        style={{ height: '80px', transform }}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          fill={color}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
};

export default WaveDivider;
