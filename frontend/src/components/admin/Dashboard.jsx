const Dashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-xl p-6">
          <h3 className="text-gray-400 text-sm mb-2">Total Projects</h3>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="text-gray-400 text-sm mb-2">Total Services</h3>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="text-gray-400 text-sm mb-2">New Inquiries</h3>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;