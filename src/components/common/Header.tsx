import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useGarage } from '../../context/GarageContext';
import { useLocation } from '../../context/LocationContext';
import { vehiclesData } from '../../data/vehicles';
import { newsData } from '../../data/news';
import { 
  Search, 
  Heart, 
  MapPin, 
  User, 
  Menu, 
  X, 
  ArrowRight,
  GitCompare
} from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
  onMobileMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoginClick, onMobileMenuToggle }) => {
  const navigate = useNavigate();
  const { wishlist, compareList } = useGarage();
  const { city } = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  
  // Mobile search toggle
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Monitor sticky scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close suggestions on clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Real-time suggestions query filtering
  const getSuggestions = () => {
    if (!searchQuery.trim()) return { vehicles: [], news: [], brands: [] };
    const query = searchQuery.toLowerCase();

    const filteredVehicles = vehiclesData.filter(v => 
      v.brand.toLowerCase().includes(query) || 
      v.model.toLowerCase().includes(query) ||
      `${v.brand} ${v.model}`.toLowerCase().includes(query)
    ).slice(0, 4);

    const filteredNews = newsData.filter(n => 
      n.title.toLowerCase().includes(query)
    ).slice(0, 3);

    // Extract unique matching brands
    const brandsList = Array.from(new Set(vehiclesData.map(v => v.brand)));
    const filteredBrands = brandsList.filter(b => 
      b.toLowerCase().includes(query)
    ).slice(0, 3);

    return {
      vehicles: filteredVehicles,
      news: filteredNews,
      brands: filteredBrands
    };
  };

  const suggestions = getSuggestions();
  const hasSuggestions = suggestions.vehicles.length > 0 || suggestions.news.length > 0 || suggestions.brands.length > 0;

  const handleSuggestionClick = (path: string) => {
    navigate(path);
    setSearchQuery('');
    setShowSuggestions(false);
    setIsMobileSearchOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/cars?search=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
      setIsMobileSearchOpen(false);
    }
  };

  return (
    <header className={`w-full z-40 bg-brand-surface border-b border-brand-border transition-all duration-300 ${
      isSticky ? 'sticky top-0 shadow-premium py-2' : 'py-3.5 md:py-4.5'
    }`}>
      <div className="max-w-[1300px] mx-auto px-4">
        
        {/* --- MAIN HEADER ROW --- */}
        <div className="flex items-center justify-between gap-4 h-11">
          
          {/* Logo & Hamburg Menu Toggle (both mobile/desktop) */}
          <div className="flex items-center gap-2.5">
            <button 
              onClick={onMobileMenuToggle} 
              className="text-brand-dark hover:text-brand-red p-1.5 cursor-pointer focus:outline-none"
              aria-label="Open navigation drawer"
            >
              <Menu size={22} />
            </button>
            
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-brand-red text-white p-2 rounded-lg transform -skew-x-12 group-hover:scale-105 transition-transform">
                <span className="font-extrabold text-base md:text-xl tracking-tight leading-none block">AG</span>
              </div>
              <span className="font-extrabold text-lg md:text-2xl tracking-tighter text-brand-dark group-hover:text-brand-red transition-colors">
                OCTANE<span className="text-brand-red">.</span>
              </span>
            </Link>
          </div>

          {/* DESKTOP SEARCH BAR (Hidden on mobile) */}
          <div className="hidden md:block flex-1 max-w-xl relative" ref={suggestionsRef}>
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search cars, bikes, brands, news..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full h-11 pl-11 pr-4 bg-brand-light text-sm text-brand-dark rounded-full border border-brand-border focus:border-brand-red focus:bg-white focus:outline-none shadow-inner"
              />
              <Search size={18} className="absolute left-4 top-3.5 text-brand-muted" />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-3.5 text-brand-muted hover:text-brand-red"
                >
                  <X size={16} />
                </button>
              )}
            </form>

            {/* Suggestions Overlay (Desktop) */}
            {showSuggestions && searchQuery && (
              <div className="absolute top-13 left-0 w-full bg-white border border-brand-border rounded-2xl shadow-premium z-50 overflow-hidden text-left">
                {hasSuggestions ? (
                  <div className="p-2.5 max-h-[400px] overflow-y-auto">
                    {/* Brands match */}
                    {suggestions.brands.length > 0 && (
                      <div className="mb-3">
                        <div className="px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                          Brands
                        </div>
                        {suggestions.brands.map((b) => (
                          <button
                            key={b}
                            onClick={() => handleSuggestionClick(`/cars?brand=${b}`)}
                            className="w-full px-3.5 py-2 hover:bg-brand-light text-xs font-semibold text-brand-dark flex items-center justify-between rounded-lg transition-colors cursor-pointer"
                          >
                            <span>{b} India</span>
                            <ArrowRight size={13} className="text-brand-muted" />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Vehicles match */}
                    {suggestions.vehicles.length > 0 && (
                      <div className="mb-3">
                        <div className="px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                          Vehicles
                        </div>
                        {suggestions.vehicles.map((v) => (
                          <button
                            key={v.id}
                            onClick={() => handleSuggestionClick(`/${v.category}s/${v.slug}`)}
                            className="w-full px-3.5 py-2 hover:bg-brand-light text-xs text-brand-dark flex items-center justify-between rounded-lg transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <img src={v.image} alt={v.model} className="w-8 h-5 object-cover rounded" />
                              <span className="font-bold">{v.brand} {v.model}</span>
                            </div>
                            <span className="text-[11px] text-brand-red font-semibold">
                              ₹{v.priceMin} Lakh+
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* News match */}
                    {suggestions.news.length > 0 && (
                      <div>
                        <div className="px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                          News & Reviews
                        </div>
                        {suggestions.news.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => handleSuggestionClick(`/news/${n.slug}`)}
                            className="w-full px-3.5 py-2 hover:bg-brand-light text-xs text-brand-dark text-left truncate block rounded-lg transition-colors cursor-pointer"
                          >
                            <span className="font-medium">{n.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-6 text-center text-xs text-brand-muted font-bold">
                    No matches found for "{searchQuery}".
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Header Navigation Icons */}
          <div className="flex items-center gap-1 sm:gap-3">
            
            {/* Mobile Search Icon Toggle */}
            <button 
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="md:hidden p-2 text-brand-muted hover:text-brand-red rounded-full transition-colors cursor-pointer"
              aria-label="Toggle mobile search"
            >
              <Search size={20} />
            </button>

            {/* Location Context (Desktop/Tablet only) */}
            <div className="hidden sm:flex items-center gap-1 bg-brand-light px-3.5 py-2 rounded-full border border-brand-border select-none">
              <MapPin size={13} className="text-brand-red" />
              <span className="text-xs font-bold text-brand-dark">{city}</span>
            </div>

            {/* Comparisons Tool Link */}
            <Link 
              to="/compare" 
              className="p-2 text-brand-muted hover:text-brand-red rounded-full transition-colors flex items-center justify-center cursor-pointer"
              title="Compare Vehicles"
            >
              <GitCompare size={20} />
              {compareList.length > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-red text-white text-[8px] font-extrabold flex items-center justify-center rounded-full">
                  {compareList.length}
                </span>
              )}
            </Link>

            {/* Wishlist Link */}
            <Link 
              to="/profile?tab=garage" 
              className="p-2 text-brand-muted hover:text-brand-red rounded-full transition-colors flex items-center justify-center cursor-pointer"
              title="My Garage"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-red text-white text-[8px] font-extrabold flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Profile CTA (Desktop only) */}
            <button 
              onClick={onLoginClick}
              className="hidden md:flex items-center gap-2 bg-brand-dark text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-brand-red cursor-pointer"
            >
              <User size={13} />
              <span>My Profile</span>
            </button>

          </div>

        </div>

        {/* --- DEDICATED MOBILE FULL-WIDTH SEARCH BAR (PRD 7) --- */}
        {isMobileSearchOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-brand-border animate-fade-in" ref={suggestionsRef}>
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search cars, bikes, news..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full h-11 pl-11 pr-4 bg-brand-light text-sm text-brand-dark rounded-xl border border-brand-border focus:border-brand-red focus:bg-white focus:outline-none"
              />
              <Search size={16} className="absolute left-4 top-3.5 text-brand-muted" />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-3.5 text-brand-muted hover:text-brand-red"
                >
                  <X size={15} />
                </button>
              )}
            </form>

            {/* Suggestions Overlay (Mobile) */}
            {showSuggestions && searchQuery && (
              <div className="absolute left-4 right-4 bg-white border border-brand-border rounded-xl shadow-premium z-50 overflow-hidden text-left mt-1.5">
                {hasSuggestions ? (
                  <div className="p-2 max-h-[300px] overflow-y-auto">
                    {suggestions.vehicles.length > 0 && (
                      <div className="mb-2">
                        <div className="px-3 py-1 text-[9px] font-extrabold uppercase tracking-widest text-brand-muted">
                          Vehicles
                        </div>
                        {suggestions.vehicles.map((v) => (
                          <button
                            key={v.id}
                            onClick={() => handleSuggestionClick(`/${v.category}s/${v.slug}`)}
                            className="w-full px-3 py-1.5 hover:bg-brand-light text-xs text-brand-dark flex items-center justify-between rounded-lg cursor-pointer"
                          >
                            <span className="font-bold">{v.brand} {v.model}</span>
                            <span className="text-[10px] text-brand-red font-bold">₹{v.priceMin}L+</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {suggestions.news.length > 0 && (
                      <div>
                        <div className="px-3 py-1 text-[9px] font-extrabold uppercase tracking-widest text-brand-muted">
                          News
                        </div>
                        {suggestions.news.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => handleSuggestionClick(`/news/${n.slug}`)}
                            className="w-full px-3 py-1.5 hover:bg-brand-light text-xs text-brand-dark text-left truncate block rounded-lg cursor-pointer"
                          >
                            <span className="font-medium">{n.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-brand-muted font-bold">
                    No results.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </header>
  );
};
