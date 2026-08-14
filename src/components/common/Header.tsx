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
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/cars?search=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
    }
  };

  return (
    <header className={`w-full z-40 bg-brand-surface border-b border-brand-border transition-all duration-300 ${
      isSticky ? 'sticky top-0 shadow-premium py-2' : 'py-4.5'
    }`}>
      <div className="max-w-[1300px] mx-auto px-4 flex items-center justify-between gap-4">
        
        {/* Logo and Mobile Menu toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onMobileMenuToggle} 
            className="md:hidden text-brand-dark hover:text-brand-red p-1 cursor-pointer"
          >
            <Menu size={24} />
          </button>
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-brand-red text-white p-2 rounded-lg transform -skew-x-12 group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-xl tracking-tight leading-none block">AG</span>
            </div>
            <span className="font-extrabold text-2xl tracking-tighter text-brand-dark group-hover:text-brand-red transition-colors hidden sm:block">
              OCTANE<span className="text-brand-red">.</span>
            </span>
          </Link>
        </div>

        {/* Global Search Bar Module */}
        <div className="flex-1 max-w-xl relative" ref={suggestionsRef}>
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

          {/* Autocomplete dropdown overlay */}
          {showSuggestions && searchQuery && (
            <div className="absolute top-13 left-0 w-full bg-white border border-brand-border rounded-2xl shadow-premium z-50 overflow-hidden text-left">
              {hasSuggestions ? (
                <div className="p-2.5 max-h-[420px] overflow-y-auto">
                  {/* Brands match */}
                  {suggestions.brands.length > 0 && (
                    <div className="mb-3.5">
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
                          <ArrowRight size={13} className="text-brand-muted opacity-0 group-hover:opacity-100" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Vehicles match */}
                  {suggestions.vehicles.length > 0 && (
                    <div className="mb-3.5">
                      <div className="px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-muted">
                        Vehicles
                      </div>
                      {suggestions.vehicles.map((v) => (
                        <button
                          key={v.id}
                          onClick={() => handleSuggestionClick(`/${v.category}s/${v.slug}`)}
                          className="w-full px-3.5 py-2 hover:bg-brand-light text-xs text-brand-dark flex items-center justify-between rounded-lg transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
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

                  {/* Editorial match */}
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
                <div className="p-6 text-center text-xs text-brand-muted">
                  No matches found for <span className="font-semibold text-brand-dark">"{searchQuery}"</span>. Try another keyword.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Nav Options (Wishlist, Compare, Profile, Location-indicator) */}
        <div className="flex items-center gap-4">
          
          {/* Location Indicator (Quick change) */}
          <div className="hidden lg:flex items-center gap-1 bg-brand-light px-3.5 py-2 rounded-full border border-brand-border select-none">
            <MapPin size={14} className="text-brand-red" />
            <span className="text-xs font-bold text-brand-dark">{city}</span>
          </div>

          {/* Comparison quick links */}
          <Link 
            to="/compare" 
            className="relative p-2 text-brand-muted hover:text-brand-red hover:bg-brand-light rounded-full transition-colors flex items-center justify-center cursor-pointer"
            title="Comparison Tool"
          >
            <GitCompare size={20} />
            {compareList.length > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-brand-red text-white text-[9px] font-extrabold flex items-center justify-center rounded-full border border-brand-surface animate-bounce">
                {compareList.length}
              </span>
            )}
          </Link>

          {/* Wishlist Link */}
          <Link 
            to="/profile?tab=garage" 
            className="relative p-2 text-brand-muted hover:text-brand-red hover:bg-brand-light rounded-full transition-colors flex items-center justify-center cursor-pointer"
            title="My Garage"
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-brand-red text-white text-[9px] font-extrabold flex items-center justify-center rounded-full border border-brand-surface">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* User Account Login */}
          <button 
            onClick={onLoginClick}
            className="hidden md:flex items-center gap-2 bg-brand-dark text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-brand-red hover:shadow-premium cursor-pointer"
          >
            <User size={14} />
            <span>My Profile</span>
          </button>
        </div>

      </div>
    </header>
  );
};
