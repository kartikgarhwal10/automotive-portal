import React, { useState } from 'react';
import { usedCarsData } from '../data/usedCars';
import { useLocation } from '../context/LocationContext';
import { ShieldCheck, MapPin } from 'lucide-react';

interface UsedCarsProps {
  onRequestEnquiry: (vehicleName: string, variantName?: string) => void;
}

export const UsedCars: React.FC<UsedCarsProps> = ({ onRequestEnquiry }) => {
  const { city: userCity, setCity } = useLocation();

  // Filter States
  const [activeCity, setActiveCity] = useState<string>(userCity);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('');
  const [selectedTrans, setSelectedTrans] = useState('');
  const [onlyCertified, setOnlyCertified] = useState(false);
  const [priceMax, setPriceMax] = useState<number>(25); // In Lakhs

  // Extract filters
  const uniqueBrands = Array.from(new Set(usedCarsData.map(c => c.brand)));
  const uniqueFuels = Array.from(new Set(usedCarsData.map(c => c.fuel)));

  // Filter implementation
  const getFilteredUsedCars = () => {
    return usedCarsData.filter((car) => {
      if (activeCity && car.city !== activeCity) return false;
      if (selectedBrand && car.brand !== selectedBrand) return false;
      if (selectedFuel && car.fuel !== selectedFuel) return false;
      if (selectedTrans && car.transmission !== selectedTrans) return false;
      if (onlyCertified && !car.isCertified) return false;
      if (car.price > priceMax) return false;
      return true;
    });
  };

  const filteredList = getFilteredUsedCars();

  const handleSellValuationClick = () => {
    onRequestEnquiry('Used Car Valuation Request', 'Seller Appraisal');
  };

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8 select-none text-left space-y-12 animate-fade-in">
      
      {/* 1. DOUBLE SPLIT BUY/SELL HERO CTA (PRD 27) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        
        {/* Left Side: Buy Used */}
        <div className="bg-brand-dark text-white rounded-3xl p-6 md:p-8 flex flex-col justify-between border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-10"></div>
          <div className="relative z-10 space-y-4">
            <span className="text-[9px] bg-brand-red text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit">
              BUY MARKETPLACE
            </span>
            <h2 className="text-xl md:text-2xl font-black uppercase">Browse Verified Cars</h2>
            <p className="text-xs text-white/70 leading-relaxed font-semibold">
              Browse thoroughly inspected used cars with verification badges (certified, warranty, accident-free) from verified dealers in your city.
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('inventory-catalog');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="relative z-10 w-fit mt-6 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold px-6 py-3 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
          >
            Explore Inventory
          </button>
        </div>

        {/* Right Side: Sell Used */}
        <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-premium relative overflow-hidden">
          <div className="space-y-4">
            <span className="text-[9px] bg-brand-dark text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit">
              SELL MARKETPLACE
            </span>
            <h2 className="text-xl md:text-2xl font-black text-brand-dark uppercase">Instant Evaluation</h2>
            <p className="text-xs text-brand-muted leading-relaxed font-semibold">
              Sell your car directly at the highest price. Provide details and get a free inspection, professional valuation, and instant cash transfer.
            </p>
          </div>
          <button
            onClick={handleSellValuationClick}
            className="w-fit mt-6 bg-brand-dark hover:bg-brand-red text-white text-xs font-bold px-6 py-3 rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
          >
            Get Your Car Valued
          </button>
        </div>

      </section>

      {/* 2. INVENTORY CATALOG SEARCH FILTER SECTION */}
      <section id="inventory-catalog" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-border pb-6 gap-4">
          <div>
            <h3 className="font-extrabold text-lg text-brand-dark uppercase tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
              Used Inventory in {activeCity}
            </h3>
            <p className="text-xs text-brand-muted mt-0.5">Showing {filteredList.length} verified listings in your area</p>
          </div>

          {/* Quick city changer */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-muted font-bold uppercase flex items-center gap-1">
              <MapPin size={12} className="text-brand-red" />
              City:
            </span>
            <select
              value={activeCity}
              onChange={(e) => {
                setActiveCity(e.target.value);
                setCity(e.target.value as any);
              }}
              className="h-9 px-3 bg-white border border-brand-border rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
            >
              {['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Ahmedabad'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Toolbar & Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Advanced filters card */}
          <aside className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium space-y-6 h-fit">
            <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider border-b border-brand-border pb-3 flex items-center gap-1">
              <ShieldCheck size={16} className="text-brand-red" />
              Refine Search
            </h4>

            {/* Price Max */}
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-brand-muted uppercase">Max Price</span>
                <span className="text-brand-red">₹{priceMax} Lakh</span>
              </div>
              <input
                type="range"
                min={4}
                max={30}
                step={1}
                value={priceMax}
                onChange={(e) => setPriceMax(parseInt(e.target.value))}
                className="w-full h-1 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
              />
            </div>

            {/* Brand Dropdown */}
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1.5">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full h-10 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red"
              >
                <option value="">All Brands</option>
                {uniqueBrands.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* Fuel dropdown */}
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1.5">Fuel</label>
              <select
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full h-10 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red"
              >
                <option value="">All Fuels</option>
                {uniqueFuels.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            {/* Certified toggle */}
            <label className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer">
              <input
                type="checkbox"
                checked={onlyCertified}
                onChange={(e) => setOnlyCertified(e.target.checked)}
                className="accent-brand-red rounded border-brand-border h-4 w-4"
              />
              <span>Certified Vehicles Only</span>
            </label>
          </aside>

          {/* Listings list */}
          <main className="lg:col-span-3">
            {filteredList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredList.map((car) => (
                  <div
                    key={car.id}
                    className="bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div>
                      {/* Image container */}
                      <div className="aspect-[16/10] overflow-hidden bg-brand-light relative">
                        <img src={car.image} alt={car.model} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
                        
                        {/* Verified Badges */}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                          {car.isCertified && (
                            <span className="bg-emerald-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow">
                              Certified
                            </span>
                          )}
                          {car.isInspected && (
                            <span className="bg-brand-dark text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow">
                              Inspected
                            </span>
                          )}
                        </div>

                        {/* City Overlay */}
                        <span className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm text-brand-dark text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <MapPin size={10} className="text-brand-red" />
                          {car.city}
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="p-5 text-left space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-extrabold text-sm md:text-base text-brand-dark leading-snug">
                            {car.year} {car.brand} {car.model}
                          </h4>
                          <span className="text-sm font-black text-brand-red whitespace-nowrap">
                            ₹{car.price} Lakh
                          </span>
                        </div>
                        <p className="text-[10px] text-brand-muted font-bold uppercase">{car.variant}</p>
                        
                        {/* Vehicle Stats grid */}
                        <div className="grid grid-cols-3 gap-2 bg-brand-light p-2.5 rounded-xl text-[10px] font-bold text-brand-muted uppercase text-center mt-2.5">
                          <div>
                            <span className="block text-[8px] text-brand-muted/70 font-semibold mb-0.5">Odometer</span>
                            <span className="text-brand-dark">{car.kmDriven.toLocaleString()} km</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-brand-muted/70 font-semibold mb-0.5">Fuel</span>
                            <span className="text-brand-dark">{car.fuel}</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-brand-muted/70 font-semibold mb-0.5">Owner</span>
                            <span className="text-brand-dark">{car.ownerType}</span>
                          </div>
                        </div>

                        {/* Badges indicators (accident free, warranty, single owner) */}
                        <div className="flex flex-wrap gap-2 pt-2 text-[10px] font-bold text-brand-muted">
                          {car.hasWarranty && <span className="bg-emerald-500/10 text-emerald-700 px-2 py-0.5 rounded border border-emerald-500/15">✓ Warranty Active</span>}
                          {car.noAccident && <span className="bg-emerald-500/10 text-emerald-700 px-2 py-0.5 rounded border border-emerald-500/15">✓ Zero Accidents</span>}
                        </div>
                      </div>
                    </div>

                    {/* Bottom action */}
                    <div className="px-5 pb-5 pt-3 border-t border-brand-border flex items-center justify-between text-left">
                      <div className="leading-none">
                        <span className="text-[9px] text-brand-muted font-bold uppercase block">Dealer</span>
                        <span className="text-[11px] font-extrabold text-brand-dark mt-1 block truncate max-w-[120px]">{car.dealerName}</span>
                      </div>
                      <button
                        onClick={() => onRequestEnquiry(car.brand + ' ' + car.model + ' (Used)', car.variant)}
                        className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                      >
                        Enquire Deal
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 my-10 shadow-premium">
                <span className="text-4xl">🚗</span>
                <h3 className="font-extrabold text-lg text-brand-dark">No Listings Available</h3>
                <p className="text-xs text-brand-muted leading-relaxed font-semibold">
                  There are no verified used vehicles matching these filters in {activeCity}. Try widening your price filters.
                </p>
                <button
                  onClick={() => { setSelectedBrand(''); setSelectedFuel(''); setSelectedTrans(''); setOnlyCertified(false); setPriceMax(25); }}
                  className="bg-brand-red text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase transition-colors"
                >
                  Reset Marketplace Filters
                </button>
              </div>
            )}
          </main>
        </div>

      </section>

    </div>
  );
};
