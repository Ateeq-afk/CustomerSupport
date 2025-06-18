import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

// Brand Landing Pages
import SamsungLanding from './pages/brands/SamsungLanding';
import LGLanding from './pages/brands/LGLanding';
import BoschLanding from './pages/brands/BoschLanding';
import WhirlpoolLanding from './pages/brands/WhirlpoolLanding';
import PanasonicLanding from './pages/brands/PanasonicLanding';
import GodrejLanding from './pages/brands/GodrejLanding';
import SonyLanding from './pages/brands/SonyLanding';
import HaierLanding from './pages/brands/HaierLanding';
import OnidaLanding from './pages/brands/OnidaLanding';
import IFBLanding from './pages/brands/IFBLanding';

function AppContent() {
  const location = useLocation();
  
  // Define brand landing page routes where we should hide Premium Appliance header/footer
  const brandPages = [
    '/samsung-service',
    '/lg-service', 
    '/bosch-service',
    '/whirlpool-service',
    '/panasonic-service',
    '/godrej-service',
    '/sony-service',
    '/haier-service',
    '/onida-service',
    '/ifb-service'
  ];
  
  // Check if current page is a brand landing page
  const isBrandPage = brandPages.includes(location.pathname);

  return (
    <div className="min-h-screen bg-white">
      {/* Only show Premium Appliance header if NOT on a brand page */}
      {!isBrandPage && <Header />}
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Brand Landing Pages */}
          <Route path="/samsung-service" element={<SamsungLanding />} />
          <Route path="/lg-service" element={<LGLanding />} />
          <Route path="/bosch-service" element={<BoschLanding />} />
          <Route path="/whirlpool-service" element={<WhirlpoolLanding />} />
          <Route path="/panasonic-service" element={<PanasonicLanding />} />
          <Route path="/godrej-service" element={<GodrejLanding />} />
          <Route path="/sony-service" element={<SonyLanding />} />
          <Route path="/haier-service" element={<HaierLanding />} />
          <Route path="/onida-service" element={<OnidaLanding />} />
          <Route path="/ifb-service" element={<IFBLanding />} />
        </Routes>
      </main>
      
      {/* Only show Premium Appliance footer if NOT on a brand page */}
      {!isBrandPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;