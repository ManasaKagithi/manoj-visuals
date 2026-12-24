import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Trash2, Mail, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const Inquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInquiries = async () => {
    try {
      const res = await api.get('/inquiries');
      setInquiries(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.patch(`/inquiries/${id}`, { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
      fetchInquiries();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await api.delete(`/inquiries/${id}`);
      toast.success('Inquiry deleted');
      fetchInquiries();
    } catch (error) {
      toast.error('Failed to delete inquiry');
    }
  };

  // Function to open email client
  const handleReply = (inquiry) => {
    const subject = encodeURIComponent(`Re: Your inquiry about ${inquiry.serviceRequired || 'our services'}`);
    const body = encodeURIComponent(`Hi ${inquiry.name},\n\nThank you for reaching out to Manoj Visuals. We received your message regarding "${inquiry.message.substring(0, 50)}...".\n\nWe will get back to you shortly.\n\nBest regards,\nManoj Visuals Team`);
    window.location.href = `mailto:${inquiry.email}?subject=${subject}&body=${body}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-500/20 text-blue-400';
      case 'Contacted': return 'bg-yellow-500/20 text-yellow-400';
      case 'In Progress': return 'bg-purple-500/20 text-purple-400';
      case 'Completed': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Manage Inquiries</h1>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-accent-orange border-t-transparent rounded-full animate-spin" />
        </div>
      ) : inquiries.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center">
          <p className="text-gray-400 text-lg">No inquiries yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div key={inq._id} className="glass rounded-xl p-6 flex flex-col md:flex-row justify-between gap-4">
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white">{inq.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(inq.status)}`}>
                    {inq.status}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{inq.email} • {inq.phone}</p>
                <p className="text-gray-300">{inq.message}</p>
                {inq.serviceRequired && (
                  <p className="text-accent-orange text-sm mt-2">Service: {inq.serviceRequired}</p>
                )}
              </div>
              
              <div className="flex flex-col gap-2 md:items-end">
                <div className="flex gap-2">
                  {/* ✅ NEW: Reply Button */}
                  <button
                    onClick={() => handleReply(inq)}
                    className="flex items-center gap-2 px-3 py-2 bg-accent-orange/20 text-accent-orange rounded-lg hover:bg-accent-orange hover:text-white transition-colors text-sm"
                  >
                    <Mail size={16} /> Reply
                  </button>
                  
                  <select
                    value={inq.status}
                    onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                    className="bg-primary-bg border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-accent-orange"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
                <button
                  onClick={() => handleDelete(inq._id)}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inquiries;