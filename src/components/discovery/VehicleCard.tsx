import React from 'react';
import { Link } from 'react-router-dom';
import { useGarage } from '../../context/GarageContext';
import type { Vehicle } from '../../data/vehicles';
import { Heart, Star, GitCompare } from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const { 
    isInWishlist, 
    toggleWishlist, 
    isInCompare, 
    addToCompare, 
    removeFromCompare 
  } = useGarage();

  const isSaved = isInWishlist(vehicle.id);
  const isCompared = isInCompare(vehicle.id);

  const handleCompareChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const res = addToCompare(vehicle.id);
      if (!res.success) {
        // Uncheck the checkbox
        e.target.checked = false;
        alert(res.message);
      }
    } else {
      removeFromCompare(vehicle.id);
    }
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(vehicle.id);
  };

  const formatPrice = (min: number, max: number) => {
    if (min === max) {
      return `₹${min.toFixed(2)} Lakh`;
    }
    return `₹${min.toFixed(2)} - ₹${max.toFixed(2)} Lakh`;
  };

  return (
    <div className="bg-white border border-brand-border rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 group flex flex-col h-full relative select-none">
      
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-light">
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Wishlist Heart Overlay */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full shadow-md text-brand-dark transition-colors cursor-pointer z-10"
        >
          <Heart
            size={16}
            className={`${isSaved ? 'fill-brand-red text-brand-red scale-110' : 'text-brand-muted hover:text-brand-dark'} transition-all`}
          />
        </button>

        {/* Launch badges for premium differentiation */}
        {vehicle.isUpcoming && (
          <span className="absolute top-3 left-3 bg-brand-dark text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">
            Coming Soon
          </span>
        )}
        {vehicle.isElectric && (
          <span className="absolute bottom-3 left-3 bg-emerald-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">
            100% EV
          </span>
        )}
      </div>

      {/* Card Content Details */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* Brand & Stars */}
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] font-bold text-brand-muted uppercase tracking-wider">
            {vehicle.brand}
          </span>
          <div className="flex items-center gap-1 bg-brand-light px-2 py-0.5 rounded text-[10px] font-extrabold text-brand-dark">
            <Star size={10} className="fill-amber-400 text-amber-400" />
            <span>{vehicle.rating}</span>
          </div>
        </div>

        {/* Model Title */}
        <h4 className="font-extrabold text-base text-brand-dark leading-snug mb-1.5 group-hover:text-brand-red transition-colors">
          {vehicle.brand} {vehicle.model}
        </h4>

        {/* Starting Price Range */}
        <p className="text-sm font-extrabold text-brand-red mb-3">
          {formatPrice(vehicle.priceMin, vehicle.priceMax)}
          <span className="text-[10px] font-normal text-brand-muted block mt-0.5">
            Ex-showroom price
          </span>
        </p>

        <hr className="border-brand-border my-2.5" />

        {/* Specs Metadata */}
        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-[11px] text-brand-muted mb-4 font-semibold">
          <div className="flex items-center gap-1.5 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
            <span>{vehicle.fuelTypes.join(', ')}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
            <span>{vehicle.transmissions.slice(0, 2).join(', ')}</span>
          </div>
        </div>

        {/* Footer actions: Compare checkbox and Details button */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          
          <label className="flex items-center gap-1.5 text-xs text-brand-muted font-bold cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isCompared}
              onChange={handleCompareChange}
              className="accent-brand-red rounded border-brand-border h-4 w-4"
            />
            <span className="flex items-center gap-0.5">
              <GitCompare size={12} />
              Compare
            </span>
          </label>

          <Link
            to={`/${vehicle.category}s/${vehicle.slug}`}
            className="bg-brand-light hover:bg-brand-red hover:text-white text-brand-dark text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
          >
            View Details
          </Link>
        </div>

      </div>

    </div>
  );
};
