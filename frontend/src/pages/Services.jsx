import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, Sparkles, Film, Wand2, ArrowRight } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { services } from '../utils/mockData';

const iconMap = { Box, Sparkles, Film, Wand2 };

const Services = () => (
  <Layout>
    <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="section-heading mb-4">Our <span className="gradient-text">Services</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive creative solutions for your visual storytelling needs.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] || Box;
          return (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 hover:border-accent-orange/30 transition-colors group"
            >
              <div className="w-16 h-16 rounded-xl bg-accent-orange/15 flex items-center justify-center mb-6 group-hover:bg-accent-orange/30 transition-colors">
                <Icon className="text-accent-orange" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{service.name}</h3>
              <p className="text-gray-400 mb-6">{service.fullDescription}</p>
              <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-accent-orange font-medium hover:gap-3 transition-all">
                Learn More <ArrowRight size={18} />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  </Layout>
);

export default Services;