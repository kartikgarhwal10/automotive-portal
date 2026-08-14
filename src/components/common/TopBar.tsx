import React from 'react';
import { useLocation } from '../../context/LocationContext';
import type { City } from '../../context/LocationContext';
import { MapPin, TrendingUp, Smartphone, Award, ChevronDown } from 'lucide-react';

interface TopBarProps {
  onLoginClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onLoginClick }) => {
  const { city, setCity } = useLocation();

  const cities: City[] = ['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Ahmedabad'];

  return (
    <div className="hidden md:block h-9 bg-brand-dark text-white border-b border-white/10 text-xs transition-all select-none">
      <div className="max-w-[1300px] h-full mx-auto px-4 flex items-center justify-between">
        
        {/* Left Side: News Ticker / Location */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-white/70">
            <span className="bg-brand-red text-[10px] text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider scale-90">
              NEW
            </span>
            <span className="hover:text-white cursor-pointer transition-colors line-clamp-1">
              Tata Curvv EV price starts at ₹17.49 Lakh!
            </span>
          </div>

          <div className="h-3 w-px bg-white/20"></div>

          <div className="flex items-center gap-1.5 text-white/80 hover:text-white">
            <TrendingUp size={13} className="text-brand-red animate-pulse" />
            <span>Trending: SUV Discovery • EV Range Challenge</span>
          </div>
        </div>

        {/* Right Side: Language, App, Sell, Location Dropdown, Login */}
        <div className="flex items-center gap-5">
          {/* Location Selector */}
          <div className="relative group flex items-center gap-1 hover:text-white cursor-pointer text-white/80 py-1">
            <MapPin size={13} className="text-brand-red" />
            <span className="font-semibold">{city}</span>
            <ChevronDown size={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
            
            {/* Dropdown Menu */}
            <div className="absolute top-7 left-0 w-36 bg-brand-dark border border-white/10 rounded-md shadow-premium hidden group-hover:block z-50 py-1.5">
              {cities.map((cityName) => (
                <button
                  key={cityName}
                  onClick={() => setCity(cityName)}
                  className={`w-full text-left px-3.5 py-1.5 hover:bg-white/10 transition-colors ${
                    city === cityName ? 'text-brand-red font-bold' : 'text-white/80'
                  }`}
                >
                  {cityName}
                </button>
              ))}
            </div>
          </div>

          <div className="h-3 w-px bg-white/20"></div>

          <div className="flex items-center gap-1 hover:text-white text-white/80 cursor-pointer">
            <Smartphone size={13} />
            <span>Download App</span>
          </div>

          <div className="flex items-center gap-1 hover:text-white text-white/80 cursor-pointer">
            <Award size={13} />
            <span>Dealer/Sell Car</span>
          </div>

          <span className="text-white/40">|</span>

          <button 
            onClick={onLoginClick}
            className="hover:text-brand-red font-bold text-white/90 transition-colors"
          >
            Login / Signup
          </button>
        </div>

      </div>
    </div>
  );
};
