import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if user has seen the intro before
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    
    if (hasSeenIntro) {
      setIsVisible(false);
      return;
    }

    // Hide preloader after 4 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('hasSeenIntro', 'true');
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          className="fixed inset-0 z-[9999] bg-primary-bg flex items-center justify-center overflow-hidden"
        >
          {/* Animated Background Grid */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,117,24,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,117,24,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
          </div>

          {/* Wireframe Face (Left Side) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 0.3, x: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <svg width="200" height="300" viewBox="0 0 200 300" className="text-accent-blue">
              <path
                d="M100,50 Q150,80 150,150 Q150,220 100,250 Q50,220 50,150 Q50,80 100,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="5,5"
              />
              <circle cx="80" cy="130" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="120" cy="130" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M90,170 Q100,180 110,170" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M70,200 Q100,220 130,200" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </motion.div>

          {/* Film Strip (Top) */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 0.4, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 flex gap-2"
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="w-12 h-16 border-2 border-white/30 bg-white/5"
              />
            ))}
          </motion.div>

          {/* Dragon Silhouette (Right Side) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <svg width="250" height="300" viewBox="0 0 250 300" className="text-accent-orange">
              <path
                d="M125,50 Q180,80 200,150 Q220,220 180,250 Q150,270 125,250 Q100,270 70,250 Q30,220 50,150 Q70,80 125,50"
                fill="currentColor"
                opacity="0.3"
              />
              <circle cx="100" cy="130" r="5" fill="#FF7518" />
              <circle cx="150" cy="130" r="5" fill="#FF7518" />
              <path d="M110,180 Q125,190 140,180" fill="none" stroke="#FF7518" strokeWidth="2" />
            </svg>
          </motion.div>

          {/* Fire Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 100,
                  x: Math.random() * window.innerWidth,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  y: -200,
                  x: Math.random() * window.innerWidth + (Math.random() - 0.5) * 100,
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute w-2 h-2 rounded-full bg-accent-orange"
                style={{
                  boxShadow: '0 0 10px #FF7518',
                }}
              />
            ))}
          </div>

          {/* Center Content */}
          <div className="relative z-10 text-center">
            {/* Clapperboard Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <svg width="80" height="80" viewBox="0 0 80 80" className="mx-auto">
                <rect x="10" y="30" width="60" height="40" fill="#111522" stroke="#FF7518" strokeWidth="2" />
                <rect x="10" y="10" width="60" height="20" fill="#111522" stroke="#FF7518" strokeWidth="2" />
                <line x1="20" y1="10" x2="30" y2="30" stroke="#FF7518" strokeWidth="2" />
                <line x1="40" y1="10" x2="50" y2="30" stroke="#FF7518" strokeWidth="2" />
                <line x1="60" y1="10" x2="70" y2="30" stroke="#FF7518" strokeWidth="2" />
              </svg>
            </motion.div>

            {/* Studio Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-5xl md:text-7xl font-bold mb-4"
            >
              <span className="text-white">MANOJ</span>{' '}
              <span className="gradient-text">VISUALS</span>
            </motion.h1>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col md:flex-row items-center justify-center gap-4 text-lg md:text-xl"
            >
              <span className="text-accent-orange font-semibold tracking-wider">VFX</span>
              <span className="text-gray-500">•</span>
              <span className="text-accent-purple font-semibold tracking-wider">ANIMATION</span>
              <span className="text-gray-500">•</span>
              <span className="text-accent-blue font-semibold tracking-wider">FILM EDITING</span>
            </motion.div>

            {/* Loading Bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 3, delay: 1.2, ease: 'easeInOut' }}
              className="mt-12 h-1 bg-gradient-to-r from-accent-orange via-accent-purple to-accent-blue mx-auto max-w-md"
            />
          </div>

          {/* Lightning Flash Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0, 0.2, 0] }}
            transition={{ duration: 0.5, delay: 2.5 }}
            className="absolute inset-0 bg-white pointer-events-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;