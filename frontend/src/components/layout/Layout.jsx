import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-primary-bg text-white flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20"> {/* pt-20 accounts for fixed navbar */}
        {children}
      </main>
      <Footer />
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#111522',
            color: '#fff',
            border: '1px solid rgba(255, 117, 24, 0.3)',
          },
        }}
      />
    </div>
  );
};

export default Layout;