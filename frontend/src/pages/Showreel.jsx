import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';

const Showreel = () => (
  <Layout>
    <section className="pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="section-heading mb-4">Our <span className="gradient-text">Showreel</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A compilation of our best work from the past year, showcasing our capabilities in 3D animation, VFX, and motion design.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-accent-purple/20 border border-white/10"
      >
        <iframe
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="Manoj Visuals Showreel"
          className="absolute inset-0 w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </motion.div>

      <div className="mt-12 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Manoj Visuals Showreel 2024</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          This reel showcases our expertise in 3D animation, visual effects, motion graphics, and film editing. 
          Every frame is crafted with precision and passion.
        </p>
      </div>
    </section>
  </Layout>
);

export default Showreel;