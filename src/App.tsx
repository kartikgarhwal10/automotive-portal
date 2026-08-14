import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LocationProvider } from './context/LocationContext';
import { GarageProvider } from './context/GarageContext';
import { TopBar } from './components/common/TopBar';
import { Header } from './components/common/Header';
import { NavBar } from './components/common/NavBar';
import { Footer } from './components/common/Footer';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { Modal } from './components/common/Modal';

// Pages
import { Home } from './pages/Home';
import { VehicleListing } from './pages/VehicleListing';
import { VehicleDetail } from './pages/VehicleDetail';
import { Comparison } from './pages/Comparison';
import { UsedCars } from './pages/UsedCars';
import { NewsListing } from './pages/NewsListing';
import { ArticleDetail } from './pages/ArticleDetail';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';

import './App.css';

const App: React.FC = () => {
  // Modal states managed globally for clean page trigger actions
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [enquiryData, setEnquiryData] = useState<{
    vehicleName?: string;
    variantName?: string;
  }>({});

  const handleOpenEnquiry = (vehicleName: string, variantName?: string) => {
    setEnquiryData({ vehicleName, variantName });
    setIsEnquiryOpen(true);
  };

  return (
    <LocationProvider>
      <GarageProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-brand-light text-brand-dark antialiased font-sans">
            
            {/* Global Layout Headers */}
            <TopBar onLoginClick={() => setIsLoginOpen(true)} />
            
            <Header 
              onLoginClick={() => setIsLoginOpen(true)} 
              onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
            
            <NavBar 
              isMobileMenuOpen={isMobileMenuOpen} 
              onMobileMenuClose={() => setIsMobileMenuOpen(false)}
            />

            {/* Main Content Render Box */}
            <main className="flex-1 w-full max-w-[1300px] mx-auto px-4 py-6 md:py-10">
              <Routes>
                <Route path="/" element={<Home onRequestEnquiry={handleOpenEnquiry} />} />
                
                {/* Vehicle Listings */}
                <Route path="/cars" element={<VehicleListing category="car" />} />
                <Route path="/bikes" element={<VehicleListing category="bike" />} />
                
                {/* Vehicle Details */}
                <Route path="/cars/:slug" element={<VehicleDetail onRequestEnquiry={handleOpenEnquiry} />} />
                <Route path="/bikes/:slug" element={<VehicleDetail onRequestEnquiry={handleOpenEnquiry} />} />
                
                {/* Special Core Modules */}
                <Route path="/compare" element={<Comparison onRequestEnquiry={handleOpenEnquiry} />} />
                <Route path="/used-cars" element={<UsedCars onRequestEnquiry={handleOpenEnquiry} />} />
                
                {/* Editorial */}
                <Route path="/news" element={<NewsListing />} />
                <Route path="/news/:slug" element={<ArticleDetail />} />
                
                {/* Profile Garage dashboard */}
                <Route path="/profile" element={<Profile />} />
                
                {/* 404 Error handler */}
                <Route path="/*" element={<NotFound />} />
              </Routes>
            </main>

            {/* Global Layout Footers */}
            <Footer />
            
            {/* Mobile Bottom Sticky Nav */}
            <MobileBottomNav />

            {/* Global Modals Portal */}
            <Modal 
              isOpen={isLoginOpen} 
              onClose={() => setIsLoginOpen(false)} 
              type="login" 
            />
            <Modal 
              isOpen={isEnquiryOpen} 
              onClose={() => setIsEnquiryOpen(false)} 
              type="enquiry" 
              extraData={enquiryData}
            />

          </div>
        </Router>
      </GarageProvider>
    </LocationProvider>
  );
};

export default App;
