import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, X, Star, Calendar, ShieldCheck, Newspaper } from 'lucide-react';

interface NavBarProps {
  isMobileMenuOpen: boolean;
  onMobileMenuClose: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({ isMobileMenuOpen, onMobileMenuClose }) => {
  const navigate = useNavigate();

  const handleLinkClick = (path: string) => {
    navigate(path);
    onMobileMenuClose();
  };

  return (
    <>
      {/* --- DESKTOP NAV BAR --- */}
      <nav className="hidden md:block bg-brand-dark text-white text-[13px] font-bold tracking-wide uppercase select-none relative z-30">
        <div className="max-w-[1300px] mx-auto px-4 flex items-center gap-1">
          
          {/* New Cars Dropdown */}
          <div 
            className="group relative"
          >
            <button className="h-12 px-4 hover:bg-brand-red flex items-center gap-1 transition-colors cursor-pointer">
              <span>New Cars</span>
              <ChevronDown size={14} className="opacity-60" />
            </button>
            
            {/* Mega Menu Overlay */}
            <div className="absolute top-12 left-0 w-[800px] bg-white border border-brand-border text-brand-dark shadow-premium rounded-b-2xl p-6 hidden group-hover:grid grid-cols-4 gap-6 transition-all duration-200">
              <div>
                <h4 className="text-brand-red text-xs font-extrabold border-b border-brand-border pb-2 mb-3">Popular Models</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  <li><button onClick={() => handleLinkClick('/cars/hyundai-creta')} className="hover:text-brand-red cursor-pointer">Hyundai Creta</button></li>
                  <li><button onClick={() => handleLinkClick('/cars/tata-nexon')} className="hover:text-brand-red cursor-pointer">Tata Nexon</button></li>
                  <li><button onClick={() => handleLinkClick('/cars/mahindra-scorpio-n')} className="hover:text-brand-red cursor-pointer">Mahindra Scorpio-N</button></li>
                  <li><button onClick={() => handleLinkClick('/cars/maruti-suzuki-swift')} className="hover:text-brand-red cursor-pointer">Maruti Swift</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-brand-red text-xs font-extrabold border-b border-brand-border pb-2 mb-3">By Body Type</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  <li><button onClick={() => handleLinkClick('/cars?bodyType=SUV')} className="hover:text-brand-red cursor-pointer">SUVs</button></li>
                  <li><button onClick={() => handleLinkClick('/cars?bodyType=Hatchback')} className="hover:text-brand-red cursor-pointer">Hatchbacks</button></li>
                  <li><button onClick={() => handleLinkClick('/cars?bodyType=Sedan')} className="hover:text-brand-red cursor-pointer">Sedans</button></li>
                  <li><button onClick={() => handleLinkClick('/cars?bodyType=Coupe')} className="hover:text-brand-red cursor-pointer">Coupes</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-brand-red text-xs font-extrabold border-b border-brand-border pb-2 mb-3">By Budget</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  <li><button onClick={() => handleLinkClick('/cars?maxPrice=10')} className="hover:text-brand-red cursor-pointer">Under ₹10 Lakh</button></li>
                  <li><button onClick={() => handleLinkClick('/cars?minPrice=10&maxPrice=15')} className="hover:text-brand-red cursor-pointer">₹10 Lakh - ₹15 Lakh</button></li>
                  <li><button onClick={() => handleLinkClick('/cars?minPrice=15&maxPrice=25')} className="hover:text-brand-red cursor-pointer">₹15 Lakh - ₹25 Lakh</button></li>
                  <li><button onClick={() => handleLinkClick('/cars?minPrice=25')} className="hover:text-brand-red cursor-pointer">₹25 Lakh +</button></li>
                </ul>
              </div>

              <div className="bg-brand-light rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] bg-brand-red text-white px-2 py-0.5 rounded font-extrabold tracking-widest uppercase">
                    FEATURED EV
                  </span>
                  <h5 className="font-extrabold text-sm text-brand-dark mt-2">Tata Curvv EV</h5>
                  <p className="text-[11px] text-brand-muted font-normal mt-1 leading-relaxed">
                    India's premium SUV-Coupe starting from ₹17.49 Lakh.
                  </p>
                </div>
                <button 
                  onClick={() => handleLinkClick('/cars/tata-curvv-ev')}
                  className="mt-4 bg-brand-red hover:bg-brand-red-hover text-white text-center py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Explore Model
                </button>
              </div>
            </div>
          </div>

          {/* New Bikes Dropdown */}
          <div 
            className="group relative"
          >
            <button className="h-12 px-4 hover:bg-brand-red flex items-center gap-1 transition-colors cursor-pointer">
              <span>New Bikes</span>
              <ChevronDown size={14} className="opacity-60" />
            </button>
            
            {/* Mega Menu Overlay */}
            <div className="absolute top-12 left-0 w-[800px] bg-white border border-brand-border text-brand-dark shadow-premium rounded-b-2xl p-6 hidden group-hover:grid grid-cols-4 gap-6 transition-all duration-200">
              <div>
                <h4 className="text-brand-red text-xs font-extrabold border-b border-brand-border pb-2 mb-3">Popular Models</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  <li><button onClick={() => handleLinkClick('/bikes/royal-enfield-classic-350')} className="hover:text-brand-red cursor-pointer">RE Classic 350</button></li>
                  <li><button onClick={() => handleLinkClick('/bikes/ktm-390-duke')} className="hover:text-brand-red cursor-pointer">KTM 390 Duke</button></li>
                  <li><button onClick={() => handleLinkClick('/bikes/ola-s1-pro-gen-2')} className="hover:text-brand-red cursor-pointer">Ola S1 Pro EV</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-brand-red text-xs font-extrabold border-b border-brand-border pb-2 mb-3">By Category</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  <li><button onClick={() => handleLinkClick('/bikes?bodyType=Cruiser')} className="hover:text-brand-red cursor-pointer">Cruisers</button></li>
                  <li><button onClick={() => handleLinkClick('/bikes?bodyType=Sports')} className="hover:text-brand-red cursor-pointer">Sports Bikes</button></li>
                  <li><button onClick={() => handleLinkClick('/bikes?bodyType=Scooter')} className="hover:text-brand-red cursor-pointer">Scooters</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-brand-red text-xs font-extrabold border-b border-brand-border pb-2 mb-3">By Brands</h4>
                <ul className="space-y-2.5 text-xs font-semibold">
                  <li><button onClick={() => handleLinkClick('/bikes?brand=Royal+Enfield')} className="hover:text-brand-red cursor-pointer">Royal Enfield</button></li>
                  <li><button onClick={() => handleLinkClick('/bikes?brand=KTM')} className="hover:text-brand-red cursor-pointer">KTM India</button></li>
                  <li><button onClick={() => handleLinkClick('/bikes?brand=Ola+Electric')} className="hover:text-brand-red cursor-pointer">Ola Electric</button></li>
                </ul>
              </div>

              <div className="bg-brand-light rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] bg-brand-dark text-white px-2 py-0.5 rounded font-extrabold tracking-widest uppercase">
                    UPCOMING
                  </span>
                  <h5 className="font-extrabold text-sm text-brand-dark mt-2">Himalayan EV</h5>
                  <p className="text-[11px] text-brand-muted font-normal mt-1 leading-relaxed">
                    Adventure touring enters the electric age.
                  </p>
                </div>
                <button 
                  onClick={() => handleLinkClick('/bikes/royal-enfield-himalayan-electric')}
                  className="mt-4 bg-brand-red hover:bg-brand-red-hover text-white text-center py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                >
                  Explore Prototype
                </button>
              </div>
            </div>
          </div>

          {/* Used Cars */}
          <Link to="/used-cars" className="h-12 px-4 hover:bg-brand-red flex items-center transition-colors">
            Used Cars
          </Link>

          {/* Upcoming */}
          <button 
            onClick={() => handleLinkClick('/cars?upcoming=true')}
            className="h-12 px-4 hover:bg-brand-red flex items-center transition-colors cursor-pointer"
          >
            Upcoming
          </button>

          {/* Compare */}
          <Link to="/compare" className="h-12 px-4 hover:bg-brand-red flex items-center transition-colors">
            Compare
          </Link>

          {/* News */}
          <Link to="/news" className="h-12 px-4 hover:bg-brand-red flex items-center transition-colors">
            News & Reviews
          </Link>
        </div>
      </nav>

      {/* --- MOBILE COLLAPSIBLE DRAWER MENU --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex">
          <div className="w-[80vw] max-w-sm bg-white h-full flex flex-col shadow-2xl relative animate-slide-right animate-duration-300">
            {/* Drawer Header */}
            <div className="p-4 border-b border-brand-border flex items-center justify-between">
              <span className="font-extrabold text-lg tracking-tight text-brand-dark">
                OCTANE <span className="text-brand-red">MENU</span>
              </span>
              <button 
                onClick={onMobileMenuClose}
                className="text-brand-muted hover:text-brand-red p-1 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              <button 
                onClick={() => handleLinkClick('/')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Star size={18} className="text-brand-red" />
                <span>Home Dashboard</span>
              </button>

              <button 
                onClick={() => handleLinkClick('/cars')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Star size={18} className="text-brand-red" />
                <span>Explore New Cars</span>
              </button>

              <button 
                onClick={() => handleLinkClick('/bikes')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Star size={18} className="text-brand-red" />
                <span>Explore New Bikes</span>
              </button>

              <button 
                onClick={() => handleLinkClick('/used-cars')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <ShieldCheck size={18} className="text-brand-red" />
                <span>Used Cars Marketplace</span>
              </button>

              <button 
                onClick={() => handleLinkClick('/cars?upcoming=true')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Calendar size={18} className="text-brand-red" />
                <span>Upcoming Launches</span>
              </button>

              <button 
                onClick={() => handleLinkClick('/compare')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Star size={18} className="text-brand-red" />
                <span>Compare Vehicles</span>
              </button>

              <button 
                onClick={() => handleLinkClick('/news')}
                className="w-full text-left py-3 px-4 rounded-lg font-bold text-sm text-brand-dark hover:bg-brand-light flex items-center gap-3 transition-colors cursor-pointer"
              >
                <Newspaper size={18} className="text-brand-red" />
                <span>Automotive News</span>
              </button>

              <div className="h-px bg-brand-border my-4"></div>

              <div className="p-4 bg-brand-light rounded-2xl">
                <span className="text-[10px] text-brand-muted uppercase font-extrabold tracking-wider block mb-1">
                  Location Active
                </span>
                <span className="text-sm font-bold text-brand-dark flex items-center gap-1.5">
                  <Star size={14} className="text-brand-red" />
                  Prices tailored for Delhi NCR
                </span>
              </div>
            </div>
          </div>
          
          {/* Backdrop Tap area to close */}
          <div className="flex-1" onClick={onMobileMenuClose}></div>
        </div>
      )}
    </>
  );
};
