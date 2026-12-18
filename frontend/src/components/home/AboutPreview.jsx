import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const AboutPreview = () => (
  <section id="about" className="py-24 bg-primary-secondary/40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
      <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden aspect-video border border-accent-purple/30 shadow-[0_0_40px_rgba(139,61,255,0.2)]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1000&q=80')" }} />
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <p className="text-accent-orange text-sm font-semibold tracking-[0.25em] uppercase mb-3">Who We Are</p>
        <h2 className="section-heading mb-6">ABOUT MANOJ VISUALS</h2>
        <p className="text-gray-300 leading-relaxed mb-4">A creative studio focused on 3D Animation, Visual Effects and Film Editing. We bring stories to life with cutting-edge technology and artistic excellence.</p>
        <p className="text-gray-400 leading-relaxed mb-8">Our philosophy is simple: every pixel serves the story. We blend technical mastery with emotional design to create visuals that linger long after the screen fades.</p>
        <Link to="/about" className="btn-ghost inline-flex items-center gap-2">Know More <ArrowRight size={18} /></Link>
      </motion.div>
    </div>
  </section>
);
export default AboutPreview;