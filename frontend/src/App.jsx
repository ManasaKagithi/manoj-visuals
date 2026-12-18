import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

// Temporary placeholder for pages we will build next
const Placeholder = ({ title }) => (
  <div className="min-h-screen bg-primary-bg flex items-center justify-center pt-20">
    <h1 className="text-4xl font-bold gradient-text">{title} Page</h1>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Placeholder title="Portfolio" />} />
        <Route path="/services" element={<Placeholder title="Services" />} />
        <Route path="/about" element={<Placeholder title="About" />} />
        <Route path="/reel" element={<Placeholder title="Showreel" />} />
        <Route path="/contact" element={<Placeholder title="Contact" />} />
        <Route path="/admin/login" element={<Placeholder title="Admin Login" />} />
        <Route path="/admin/*" element={<Placeholder title="Admin Dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;