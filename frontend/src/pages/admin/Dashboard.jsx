import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { FolderOpen, Briefcase, MessageSquare, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ projects: 0, services: 0, inquiries: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch counts from protected routes
        const [projectsRes, servicesRes, inquiriesRes] = await Promise.all([
          api.get('/projects'),
          api.get('/services'),
          api.get('/inquiries')
        ]);

        setStats({
          projects: projectsRes.data.count || 0,
          services: servicesRes.data.count || 0,
          inquiries: inquiriesRes.data.count || 0
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { title: 'Total Projects', value: stats.projects, icon: FolderOpen, color: 'text-accent-orange' },
    { title: 'Total Services', value: stats.services, icon: Briefcase, color: 'text-accent-purple' },
    { title: 'New Inquiries', value: stats.inquiries, icon: MessageSquare, color: 'text-accent-blue' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name || 'Admin'} 👋</h1>
        <p className="text-gray-400 mt-2">Here's what's happening with your studio today.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-accent-orange border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((stat) => (
            <div key={stat.title} className="glass rounded-xl p-6 flex items-center justify-between">
              <div>
                <h3 className="text-gray-400 text-sm mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
              <stat.icon className={`${stat.color} opacity-80`} size={32} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;