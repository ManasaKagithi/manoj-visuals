import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle';

const projects = [
  { title: 'Neon City Chase', cat: 'VFX', img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80', slug: 'neon-city-chase' },
  { title: 'Dragon Awakening', cat: '3D Animation', img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80', slug: 'dragon-awakening' },
  { title: 'Brand Launch Reel', cat: 'Motion Graphics', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80', slug: 'brand-launch-reel' },
];

const FeaturedProjects = () => (
  <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <SectionTitle eyebrow="Selected" title="Featured Projects" description="A glimpse of our recent cinematic work." />
    <div className="grid md:grid-cols-3 gap-6">
      {projects.map((p, i) => (
        <motion.div key={p.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
          className="group rounded-xl overflow-hidden glass">
          <Link to={`/portfolio/${p.slug}`} className="block relative aspect-video overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${p.img})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </Link>
          <div className="p-5">
            <span className="text-accent-purple text-xs font-semibold uppercase tracking-wider">{p.cat}</span>
            <h3 className="text-lg font-bold text-white mt-1">{p.title}</h3>
            <Link to={`/portfolio/${p.slug}`} className="inline-block text-accent-orange text-sm mt-3 hover:underline">View Project →</Link>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);
export default FeaturedProjects;