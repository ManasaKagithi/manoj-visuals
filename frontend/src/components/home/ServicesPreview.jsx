import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Box, Sparkles, Film, Wand2 } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

const services = [
  { icon: Box, title: '3D Animation', desc: 'Full character and creature animation pipelines.' },
  { icon: Sparkles, title: 'VFX Compositing', desc: 'Photoreal integration and effects for film & ads.' },
  { icon: Film, title: 'Film Editing', desc: 'Narrative-driven editing with cinematic rhythm.' },
  { icon: Wand2, title: 'Motion Design', desc: 'Dynamic graphics, titles, and brand animation.' },
];

const ServicesPreview = () => (
  <section id="services" className="py-24 bg-primary-secondary/40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="What We Do" title="Our Services" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6 hover:border-accent-orange/50 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-accent-orange/15 flex items-center justify-center mb-4 group-hover:bg-accent-orange/30 transition-colors">
              <s.icon className="text-accent-orange" size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{s.desc}</p>
            <Link to="/services" className="text-accent-blue text-sm hover:underline">Learn More →</Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
export default ServicesPreview;