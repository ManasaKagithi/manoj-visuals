import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

const categories = [
  { title: '3D Animation', desc: 'Characters & creatures brought to life with soul.', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', to: '/portfolio?category=3D Animation' },
  { title: 'CGI Environments', desc: 'Immersive worlds built from pure imagination.', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80', to: '/portfolio?category=CGI Environments' },
  { title: 'VFX Compositing', desc: 'Seamless integration of the impossible.', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80', to: '/portfolio?category=VFX' },
  { title: 'Film Editing', desc: 'Narrative-driven cuts with cinematic rhythm.', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80', to: '/portfolio?category=Film Editing' },
  { title: 'Motion Graphics', desc: 'Design in motion that captivates and informs.', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', to: '/portfolio?category=Motion Graphics' },
];

const OurWork = () => (
  <section id="work" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <SectionTitle eyebrow="Portfolio" title="Our Work" description="Explore the craft behind every frame." />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {categories.map((c, i) => (
        <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
          className="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer">
          <Link to={c.to} className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-t from-primary-bg via-primary-bg/40 to-transparent z-10" />
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${c.img})` }} />
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-5">
              <h3 className="text-lg font-bold text-white">{c.title}</h3>
              <p className="text-gray-400 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{c.desc}</p>
              <span className="flex items-center gap-1 text-accent-orange text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-all">
                View Projects <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </section>
);

export default OurWork;