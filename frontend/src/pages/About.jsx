import { motion } from 'framer-motion';
import { Target, Eye, Workflow, Wrench } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { siteSettings } from '../utils/mockData';

const About = () => {
  const { about } = siteSettings;
  
  const highlights = [
    { icon: Eye, title: 'Our Vision', text: about.vision },
    { icon: Target, title: 'Our Mission', text: about.mission },
    { icon: Workflow, title: 'Our Process', text: 'A streamlined 4-step workflow ensuring quality and timely delivery.' },
    { icon: Wrench, title: 'Our Tools', text: 'Industry-leading software including Blender, Maya, Houdini, and Unreal Engine.' }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="section-heading mb-6">About <span className="gradient-text">Manoj Visuals</span></h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            A creative studio focused on 3D Animation, Visual Effects and Film Editing. 
            We bring stories to life with cutting-edge technology and artistic excellence.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-accent-orange/15 flex items-center justify-center mb-6">
                <item.icon className="text-accent-orange" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Creative Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {about.process.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent-purple/20 border-2 border-accent-purple/50 flex items-center justify-center mx-auto mb-4">
                  <span className="text-accent-purple font-bold text-xl">{i + 1}</span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h2 className="text-3xl font-bold text-white text-center mb-12">Software & Tools</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {about.tools.map((tool, i) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass px-6 py-3 rounded-full text-gray-300 font-medium hover:border-accent-orange/50 hover:text-white transition-colors cursor-default"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;