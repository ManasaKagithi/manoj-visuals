import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FinalCTA = () => (
  <section className="py-28 relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,61,255,0.25),transparent_60%)]" />
    <div className="relative max-w-3xl mx-auto px-4 text-center">
      <motion.h2 initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="section-heading mb-6">
        LET'S BRING YOUR <span className="gradient-text">VISION</span> TO LIFE
      </motion.h2>
      <p className="text-gray-300 text-lg mb-10">Have an idea? Let's turn your imagination into reality.</p>
      <Link to="/contact" className="btn-primary text-lg px-10 py-4 inline-block">CONTACT US</Link>
    </div>
  </section>
);
export default FinalCTA;