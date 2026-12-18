import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-primary-bg/80 via-primary-bg/60 to-primary-bg z-10" />
    <div
      className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=2070&auto=format&fit=crop')" }}
    />
    <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
        <h2 className="text-accent-orange font-semibold tracking-[0.3em] text-sm md:text-base mb-4 uppercase">
          Animation • VFX • Film Editing
        </h2>
        <h1 className="section-heading mb-6">MANOJ <span className="gradient-text">VISUALS</span></h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Turning Ideas Into Stunning Visual Experiences. We craft cinematic worlds, breathtaking VFX, and compelling digital stories.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/reel" className="btn-primary flex items-center gap-2"><Play size={18} className="fill-current" /> Watch Showreel</Link>
          <Link to="/portfolio" className="btn-ghost flex items-center gap-2 group">
            Explore Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </div>
    <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
      <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
        <div className="w-1 h-2 bg-accent-orange rounded-full" />
      </div>
    </motion.div>
  </section>
);

export default Hero;