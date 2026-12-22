import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';
import BackgroundVideo from './BackgroundVideo';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-primary-bg text-white flex flex-col">
      {/* Video sits at the very back (z-0) */}
      <BackgroundVideo />

      {/* Everything else is lifted above the video (z-10) */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </div>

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