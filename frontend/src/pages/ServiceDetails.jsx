import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Layout from '../components/layout/Layout';
import api from '../services/api';

const ServiceDetails = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/services/${slug}`);
        setService(res.data.data);
      } catch (error) {
        console.error('Failed to fetch service:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [slug]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="w-10 h-10 border-4 border-accent-orange border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  if (!service) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
            <Link to="/services" className="btn-primary inline-block">Back to Services</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/services" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={18} /> Back to Services
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-bold text-white mb-6">{service.name}</h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-12">{service.fullDescription}</p>

          {service.benefits && service.benefits.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-white mb-6">What You Get</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="glass rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle2 className="text-accent-orange flex-shrink-0" size={20} />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.workflow && service.workflow.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-8">Our Process</h2>
              <div className="space-y-6">
                {service.workflow.map((step, i) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-purple/20 border border-accent-purple/50 flex items-center justify-center">
                      <span className="text-accent-purple font-bold">{step.step}</span>
                    </div>
                    <div className="glass rounded-xl p-6 flex-grow">
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-gray-400">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link to="/contact" className="btn-primary text-lg px-10 py-4 inline-block">Start a Project</Link>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
};

export default ServiceDetails;