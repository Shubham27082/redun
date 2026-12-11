import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { team } from '../../data/content';

const Team = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="team" ref={ref} className="relative section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/team-background.png" 
          alt="Team background" 
          className="w-full h-full object-cover"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-ivory/90 to-rose/85" />
      </div>

      {/* Molecular pattern overlay on left */}
      <div className="absolute top-20 left-10 w-64 h-64 opacity-5">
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

      {/* Lab equipment on right */}
      <div className="absolute top-10 right-10 w-96 h-96 opacity-10">
        <img src="/images/hero-pharma-manufacturing.jpg" alt="" className="w-full h-full object-cover rounded-full blur-sm" />
      </div>

      <div className="container-custom relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl lg:text-5xl font-heading font-black text-burgundy mb-16 text-center"
        >
          Our Team
        </motion.h2>

        {/* Leadership */}
        <div className="space-y-16 mb-20">
          {team.leadership.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:direction-rtl' : ''
              }`}
            >
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden border-4 border-white shadow-strong bg-white">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-[500px] object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  {/* Professional overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white">
                      <div className="text-2xl font-bold mb-1">{leader.name}</div>
                      <div className="text-sm opacity-90">{leader.title}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="text-3xl font-bold text-burgundy mb-2">{leader.name}</h3>
                <div className="text-primary font-semibold mb-6">{leader.title}</div>
                <p className="text-lg text-charcoal/80 leading-relaxed">{leader.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rest of Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-burgundy mb-8 text-center">Rest of the Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.restOfTeam.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className={`bg-gradient-to-br from-rose/20 to-blush rounded-xl text-center transition-all p-6 ${
                  member.name === 'S.Chandrashekhar' 
                    ? 'shadow-xl hover:shadow-2xl border-2 border-primary/20' 
                    : 'shadow-soft hover:shadow-medium'
                }`}
              >
                <div className="text-xl font-bold text-burgundy mb-3">{member.name}</div>
                <div className="w-16 h-1 bg-primary mx-auto mb-3 rounded-full"></div>
                <div className="text-sm text-charcoal/70">{member.role}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
