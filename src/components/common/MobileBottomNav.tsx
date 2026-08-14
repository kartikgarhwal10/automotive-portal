import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, GitCompare, Heart, User } from 'lucide-react';
import { useGarage } from '../../context/GarageContext';

export const MobileBottomNav: React.FC = () => {
  const { wishlist } = useGarage();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-brand-border z-30 shadow-[0_-4px_20px_0_rgba(0,0,0,0.06)] px-4 flex items-center justify-around select-none">
      <NavLink 
        to="/"
        className={({ isActive }) => 
          `flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
            isActive ? 'text-brand-red' : 'text-brand-muted hover:text-brand-dark'
          }`
        }
      >
        <Home size={20} />
        <span>Home</span>
      </NavLink>

      <NavLink 
        to="/cars"
        className={({ isActive }) => 
          `flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
            isActive ? 'text-brand-red' : 'text-brand-muted hover:text-brand-dark'
          }`
        }
      >
        <Compass size={20} />
        <span>Explore</span>
      </NavLink>

      <NavLink 
        to="/compare"
        className={({ isActive }) => 
          `flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
            isActive ? 'text-brand-red' : 'text-brand-muted hover:text-brand-dark'
          }`
        }
      >
        <GitCompare size={20} />
        <span>Compare</span>
      </NavLink>

      <NavLink 
        to="/profile?tab=garage"
        className={({ isActive }) => 
          `flex flex-col items-center justify-center gap-1 text-[10px] font-bold relative ${
            isActive ? 'text-brand-red' : 'text-brand-muted hover:text-brand-dark'
          }`
        }
      >
        <Heart size={20} />
        <span>Saved</span>
        {wishlist.length > 0 && (
          <span className="absolute -top-1 right-2 w-3.5 h-3.5 bg-brand-red text-white text-[8px] font-extrabold flex items-center justify-center rounded-full border border-white">
            {wishlist.length}
          </span>
        )}
      </NavLink>

      <NavLink 
        to="/profile"
        className={({ isActive }) => 
          `flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
            isActive ? 'text-brand-red' : 'text-brand-muted hover:text-brand-dark'
          }`
        }
      >
        <User size={20} />
        <span>Profile</span>
      </NavLink>
    </div>
  );
};
