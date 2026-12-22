import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import Preloader from './components/layout/Preloader'; 
// Public Pages
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetails from './pages/ProjectDetails';
import Services from './pages/Services'; // Public Services Page
import ServiceDetails from './pages/ServiceDetails';
import Showreel from './pages/Showreel';
import About from './pages/About';
import Contact from './pages/Contact';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Projects from './pages/admin/Projects';
import ProjectForm from './pages/admin/ProjectForm';
import AdminServices from './pages/admin/Services'; // ✅ Renamed to avoid collision
import ServiceForm from './pages/admin/ServiceForm';
import Inquiries from './pages/admin/Inquiries';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Preloader />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<ProjectDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/reel" element={<Showreel />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/new" element={<ProjectForm />} />
            <Route path="services" element={<AdminServices />} /> {/* ✅ Uses renamed import */}
            <Route path="services/new" element={<ServiceForm />} />
            <Route path="inquiries" element={<Inquiries />} />
            <Route path="settings" element={<div className="text-white p-10">Settings Page (Coming in Phase 11)</div>} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;