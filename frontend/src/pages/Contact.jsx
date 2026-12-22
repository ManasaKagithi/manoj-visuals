import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import Layout from '../components/layout/Layout';

// Zod schema for validation
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(20, 'Message must be at least 20 characters')
});

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(contactSchema)
  });

    const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Send data to backend
      await api.post('/inquiries', data);
      toast.success('Message sent successfully! We will get back to you soon.');
      reset(); // Clear the form
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="section-heading mb-4">Get In <span className="gradient-text">Touch</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Have a project in mind? Let's discuss how we can bring your vision to life.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="glass rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-orange/15 flex items-center justify-center">
                    <Mail className="text-accent-orange" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Email</p>
                    <p className="text-white font-medium">erlamanojreddy@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-orange/15 flex items-center justify-center">
                    <Phone className="text-accent-orange" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Phone</p>
                    <p className="text-white font-medium">+91 75695 58941</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-orange/15 flex items-center justify-center">
                    <MapPin className="text-accent-orange" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Location</p>
                    <p className="text-white font-medium">Hyderabad, India</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-xl p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  {...register('name')}
                  className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange transition-colors"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange transition-colors"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                  <input
                    {...register('phone')}
                    className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange transition-colors"
                    placeholder="+91..."
                  />
                  {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Service Required</label>
                <select
                  {...register('service')}
                  className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange transition-colors"
                >
                  <option value="">Select a service</option>
                  <option value="3D Animation">3D Animation</option>
                  <option value="VFX Compositing">VFX Compositing</option>
                  <option value="Film Editing">Film Editing</option>
                  <option value="Motion Graphics">Motion Graphics</option>
                </select>
                {errors.service && <p className="text-red-400 text-sm mt-1">{errors.service.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Project Description</label>
                <textarea
                  {...register('message')}
                  rows="5"
                  className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;