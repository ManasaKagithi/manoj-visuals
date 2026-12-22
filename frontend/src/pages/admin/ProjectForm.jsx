import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Save, ArrowLeft, Upload, Film, Image } from 'lucide-react';
import toast from 'react-hot-toast';

const ProjectForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    shortDescription: '',
    category: '3D Animation',
    thumbnailUrl: '',
    videoUrl: '',
    technologies: '',
    client: '',
    isFeatured: false,
    isPublished: true
  });

  const [mediaTypes, setMediaTypes] = useState({ thumbnail: 'image', video: 'video' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleMediaUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const isUploadingThumb = type === 'thumbnail';
    if (isUploadingThumb) setUploadingThumb(true);
    else setUploadingVideo(true);

    const uploadData = new FormData();
    uploadData.append('file', file);

    try {
      const res = await api.post('/media/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setFormData(prev => ({
        ...prev,
        [type === 'thumbnail' ? 'thumbnailUrl' : 'videoUrl']: res.data.data.url
      }));
      
      // Detect media type for preview
      setMediaTypes(prev => ({
        ...prev,
        [type]: file.type.startsWith('video/') ? 'video' : 'image'
      }));

      toast.success(`${type === 'thumbnail' ? 'Thumbnail' : 'Video'} uploaded!`);
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      if (isUploadingThumb) setUploadingThumb(false);
      else setUploadingVideo(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...formData,
      technologies: formData.technologies.split(',').map(t => t.trim()).filter(t => t),
      thumbnail: formData.thumbnailUrl ? { url: formData.thumbnailUrl, publicId: '' } : undefined,
      video: formData.videoUrl ? { url: formData.videoUrl, publicId: '' } : undefined
    };

    try {
      await api.post('/projects', payload);
      toast.success('Project created successfully!');
      navigate('/admin/projects');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-white">Add New Project</h1>
      </div>

      <form onSubmit={handleSubmit} className="glass rounded-xl p-8 max-w-3xl space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">Project Title</label>
            <input type="text" name="title" required value={formData.title} onChange={handleChange}
              className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange" placeholder="e.g., Neon City Chase" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <select name="category" value={formData.category} onChange={handleChange}
              className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange">
              <option>3D Animation</option>
              <option>CGI Environments</option>
              <option>VFX</option>
              <option>Film Editing</option>
              <option>Motion Graphics</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Client Name</label>
            <input type="text" name="client" value={formData.client} onChange={handleChange}
              className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange" placeholder="e.g., Cyber Studios" />
          </div>
        </div>

        {/* Media Uploads */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-6">
          {/* Thumbnail Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Image size={16} /> Cover Image / Thumbnail
            </label>
            <div className="flex flex-col gap-3">
              <input type="file" accept="image/*,video/*" onChange={(e) => handleMediaUpload(e, 'thumbnail')}
                className="hidden" id="thumbnail-upload" />
              <label htmlFor="thumbnail-upload" className="btn-ghost cursor-pointer flex items-center justify-center gap-2 w-full">
                <Upload size={18} />
                {uploadingThumb ? 'Uploading...' : (formData.thumbnailUrl ? 'Change Cover' : 'Upload Cover')}
              </label>
              {formData.thumbnailUrl && (
                mediaTypes.thumbnail === 'video' ? (
                  <video src={formData.thumbnailUrl} controls className="w-full h-32 object-cover rounded-lg border border-white/10" />
                ) : (
                  <img src={formData.thumbnailUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg border border-white/10" />
                )
              )}
            </div>
          </div>

          {/* Video Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Film size={16} /> Project Video (Optional)
            </label>
            <div className="flex flex-col gap-3">
              <input type="file" accept="video/*" onChange={(e) => handleMediaUpload(e, 'video')}
                className="hidden" id="video-upload" />
              <label htmlFor="video-upload" className="btn-ghost cursor-pointer flex items-center justify-center gap-2 w-full">
                <Upload size={18} />
                {uploadingVideo ? 'Uploading...' : (formData.videoUrl ? 'Change Video' : 'Upload Video')}
              </label>
              {formData.videoUrl && (
                <video src={formData.videoUrl} controls className="w-full h-32 object-cover rounded-lg border border-white/10" />
              )}
            </div>
          </div>
        </div>

        {/* Descriptions */}
        <div className="space-y-6 border-t border-white/10 pt-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Short Description</label>
            <input type="text" name="shortDescription" required value={formData.shortDescription} onChange={handleChange}
              className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange" placeholder="Brief summary for cards" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Full Description</label>
            <textarea name="description" required rows="4" value={formData.description} onChange={handleChange}
              className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange resize-none" placeholder="Detailed project description..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Technologies Used (comma separated)</label>
            <input type="text" name="technologies" value={formData.technologies} onChange={handleChange}
              className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange" placeholder="Blender, Houdini, Nuke" />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-6 border-t border-white/10 pt-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange}
              className="w-4 h-4 rounded bg-primary-bg border-white/10 text-accent-orange focus:ring-accent-orange" />
            <span className="text-gray-300">Featured Project</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="isPublished" checked={formData.isPublished} onChange={handleChange}
              className="w-4 h-4 rounded bg-primary-bg border-white/10 text-accent-orange focus:ring-accent-orange" />
            <span className="text-gray-300">Publish Immediately</span>
          </label>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4">
          <button type="submit" disabled={loading}
            className="btn-primary flex items-center gap-2 disabled:opacity-50">
            <Save size={18} />
            {loading ? 'Saving...' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;