import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, Sparkles, Film, Wand2, ArrowRight } from 'lucide-react';
import Layout from '../components/layout/Layout';
import api from '../services/api';

const iconMap = { Box, Sparkles, Film, Wand2 };

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data.data);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <Layout>
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="section-heading mb-4">Our <span className="gradient-text">Services</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive creative solutions for your visual storytelling needs.</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-accent-orange border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Box;
              return (
                <motion.div
                  key={service._id}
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
        )}
      </section>
    </Layout>
  );
};

export default Services;