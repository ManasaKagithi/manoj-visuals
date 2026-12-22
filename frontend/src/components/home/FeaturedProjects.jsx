import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle';
import api from '../../services/api';

const FeaturedProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/projects?featured=true');
        // Limit to 3 for the home page
        setProjects(res.data.data.slice(0, 3));
      } catch (error) {
        console.error('Failed to fetch featured projects:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) return null;
  if (projects.length === 0) return null; // Don't show section if no featured projects

  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Selected" title="Featured Projects" description="A glimpse of our recent cinematic work." />
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div key={p._id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="group rounded-xl overflow-hidden glass">
            <Link to={`/portfolio/${p.slug}`} className="block relative aspect-video overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${p.thumbnail?.url})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </Link>
            <div className="p-5">
              <span className="text-accent-purple text-xs font-semibold uppercase tracking-wider">{p.category}</span>
              <h3 className="text-lg font-bold text-white mt-1">{p.title}</h3>
              <Link to={`/portfolio/${p.slug}`} className="inline-block text-accent-orange text-sm mt-3 hover:underline">View Project →</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;