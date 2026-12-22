import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, Layers, ArrowLeft } from 'lucide-react';
import Layout from '../components/layout/Layout';
import api from '../services/api';

const ProjectDetails = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await api.get(`/projects/${slug}`);
        setProject(res.data.data);
      } catch (error) {
        console.error('Failed to fetch project:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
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

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
            <Link to="/portfolio" className="btn-primary inline-block">Back to Portfolio</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.thumbnail?.url})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-bg via-primary-bg/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-7xl mx-auto">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={18} /> Back to Portfolio
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-accent-orange text-sm font-bold uppercase tracking-wider">{project.category}</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-2 mb-4">{project.title}</h1>
            <p className="text-xl text-gray-300 max-w-3xl">{project.shortDescription}</p>
          </motion.div>
        </div>
      </div>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-6">About the Project</h2>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">{project.description}</p>
            
            {/* Video Player */}
            {project.video?.url && (
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Project Video</h3>
                <div className="aspect-video rounded-lg overflow-hidden bg-black">
                  <video src={project.video.url} controls className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* ✅ IMAGE GALLERY INSERTED HERE */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Project Gallery</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.gallery.map((img, i) => (
                    <div key={i} className="aspect-video rounded-lg overflow-hidden border border-white/10 group">
                      <img 
                        src={img.url || img} // Handles both objects and plain strings
                        alt={`${project.title} ${i + 1}`} 
                        loading="lazy" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="glass rounded-xl p-6 h-fit">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">Project Details</h3>
            <div className="space-y-6">
              {project.client && (
                <div className="flex items-start gap-3">
                  <User className="text-accent-orange mt-1" size={20} />
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">Client</p>
                    <p className="text-white font-medium">{project.client}</p>
                  </div>
                </div>
              )}
              {project.completionDate && (
                <div className="flex items-start gap-3">
                  <Calendar className="text-accent-orange mt-1" size={20} />
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">Completed</p>
                    <p className="text-white font-medium">{new Date(project.completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
                  </div>
                </div>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <div className="flex items-start gap-3">
                  <Layers className="text-accent-orange mt-1" size={20} />
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">Technologies</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-accent-purple/20 text-accent-purple px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetails;