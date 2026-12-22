import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ServiceForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    shortDescription: '',
    fullDescription: '',
    icon: 'Box',
    benefits: [''],
    workflow: [{ step: 1, title: '', description: '' }]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (index, field, value, arrayName) => {
    const newArray = [...formData[arrayName]];
    newArray[index][field] = value;
    setFormData(prev => ({ ...prev, [arrayName]: newArray }));
  };

  const addArrayItem = (arrayName, defaultItem) => {
    setFormData(prev => ({ ...prev, [arrayName]: [...prev[arrayName], defaultItem] }));
  };

  const removeArrayItem = (index, arrayName) => {
    const newArray = formData[arrayName].filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, [arrayName]: newArray }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Clean up empty benefits
    const payload = {
      ...formData,
      benefits: formData.benefits.filter(b => b.trim() !== '')
    };

    try {
      await api.post('/services', payload);
      toast.success('Service created successfully!');
      navigate('/admin/services');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create service');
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
        <h1 className="text-3xl font-bold text-white">Add New Service</h1>
      </div>

      <form onSubmit={handleSubmit} className="glass rounded-xl p-8 max-w-3xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Service Name</label>
          <input type="text" name="name" required value={formData.name} onChange={handleChange}
            className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Short Description</label>
          <input type="text" name="shortDescription" value={formData.shortDescription} onChange={handleChange}
            className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Full Description</label>
          <textarea name="fullDescription" required rows="4" value={formData.fullDescription} onChange={handleChange}
            className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange resize-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Icon Name (Lucide)</label>
          <select name="icon" value={formData.icon} onChange={handleChange}
            className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-orange">
            <option value="Box">Box (3D)</option>
            <option value="Sparkles">Sparkles (VFX)</option>
            <option value="Film">Film (Editing)</option>
            <option value="Wand2">Wand2 (Motion)</option>
          </select>
        </div>

        {/* Benefits */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Benefits</label>
          {formData.benefits.map((benefit, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input type="text" value={benefit} onChange={(e) => handleArrayChange(i, '', e.target.value, 'benefits')}
                className="flex-grow bg-primary-bg border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-orange" placeholder="Benefit description" />
              <button type="button" onClick={() => removeArrayItem(i, 'benefits')} className="p-2 text-red-400"><Trash2 size={18} /></button>
            </div>
          ))}
          <button type="button" onClick={() => addArrayItem('benefits', '')} className="text-accent-orange text-sm flex items-center gap-1 mt-2">
            <Plus size={16} /> Add Benefit
          </button>
        </div>

        {/* Workflow */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Workflow Steps</label>
          {formData.workflow.map((step, i) => (
            <div key={i} className="glass rounded-lg p-4 mb-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Step {i + 1}</span>
                <button type="button" onClick={() => removeArrayItem(i, 'workflow')} className="text-red-400"><Trash2 size={16} /></button>
              </div>
              <input type="text" value={step.title} onChange={(e) => handleArrayChange(i, 'title', e.target.value, 'workflow')}
                className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-orange" placeholder="Step Title" />
              <input type="text" value={step.description} onChange={(e) => handleArrayChange(i, 'description', e.target.value, 'workflow')}
                className="w-full bg-primary-bg border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-orange" placeholder="Step Description" />
            </div>
          ))}
          <button type="button" onClick={() => addArrayItem('workflow', { step: formData.workflow.length + 1, title: '', description: '' })} className="text-accent-orange text-sm flex items-center gap-1">
            <Plus size={16} /> Add Step
          </button>
        </div>

        <div className="flex justify-end pt-4">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
            <Save size={18} /> {loading ? 'Saving...' : 'Create Service'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ServiceForm;