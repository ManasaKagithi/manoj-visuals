import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetails from './pages/ProjectDetails';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import Showreel from './pages/Showreel';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<ProjectDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/reel" element={<Showreel />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Admin Routes (Placeholder for Phase 7) */}
        <Route path="/admin/login" element={<div className="min-h-screen bg-primary-bg flex items-center justify-center text-white">Admin Login (Coming Soon)</div>} />
        <Route path="/admin/*" element={<div className="min-h-screen bg-primary-bg flex items-center justify-center text-white">Admin Dashboard (Coming Soon)</div>} />
      </Routes>
    </Router>
  );
}

export default App;