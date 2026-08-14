import React, { useState } from 'react';
import { usedCarsData } from '../data/usedCars';
import { useLocation } from '../context/LocationContext';
import { ShieldCheck, MapPin, Filter, X } from 'lucide-react';

interface UsedCarsProps {
  onRequestEnquiry: (vehicleName: string, variantName?: string) => void;
}

export const UsedCars: React.FC<UsedCarsProps> = ({ onRequestEnquiry }) => {
  const { setCity } = useLocation();

  const [activeCity, setActiveCity] = useState('Delhi');
  const [priceMax, setPriceMax] = useState<number>(30); // in lakhs
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedFuel, setSelectedFuel] = useState<string>('');
  const [onlyCertified, setOnlyCertified] = useState<boolean>(false);

  // Mobile filters drawer visibility (PRD 24)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter Used Cars
  const filteredList = usedCarsData.filter((car) => {
    // City filter
    if (car.city !== activeCity) return false;
    // Price filter
    if (car.price > priceMax) return false;
    // Brand filter
    if (selectedBrand && car.brand !== selectedBrand) return false;
    // Fuel filter
    if (selectedFuel && car.fuel !== selectedFuel) return false;
    // Certified filter
    if (onlyCertified && !car.isCertified) return false;
    return true;
  });

  const uniqueBrands = Array.from(new Set(usedCarsData.map((car) => car.brand)));
  const uniqueFuels = Array.from(new Set(usedCarsData.map((car) => car.fuel)));

  const handleResetFilters = () => {
    setPriceMax(30);
    setSelectedBrand('');
    setSelectedFuel('');
    setOnlyCertified(false);
  };

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8 select-none">
      
      {/* 1. USED VEHICLES HERO SECTION */}
      <section className="bg-brand-dark text-white rounded-3xl p-6 md:p-12 mb-10 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 max-w-xl space-y-4">
          <span className="text-[10px] bg-brand-red text-white px-2.5 py-0.5 rounded font-extrabold uppercase tracking-widest block w-fit">
            AG Certified Pre-Owned
          </span>
          <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-tight uppercase">
            BUY & SELL VERIFIED USED VEHICLES
          </h1>
          <p className="text-xs md:text-sm text-white/60 leading-relaxed font-semibold">
            Every pre-owned vehicle listed here undergoes a strict 150-point inspection check, comes with a 1-year engine warranty, and offers a hassle-free paper transfer.
          </p>
        </div>
      </section>

      {/* 2. MAIN MARKETPLACE CONTENT */}
      <div className="space-y-6">
        
        {/* Marketplace header controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-border pb-5 gap-4 text-left">
          <div>
            <h3 className="font-extrabold text-base md:text-lg text-brand-dark uppercase tracking-wide">
              Used Inventory in {activeCity}
            </h3>
            <p className="text-xs text-brand-muted mt-0.5">Showing {filteredList.length} verified listings in your area</p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {/* Mobile Filter trigger button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden h-10 px-4 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Filter size={14} />
              <span>Filter</span>
            </button>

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
                className="h-10 px-3 bg-white border border-brand-border rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
              >
                {['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Ahmedabad'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Filter Toolbar & Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* DESKTOP SIDEBAR FILTERS (Hidden on Mobile) */}
          <aside className="hidden lg:block bg-white border border-brand-border rounded-3xl p-5 shadow-premium space-y-6 h-fit text-left">
            <div className="flex justify-between items-center border-b border-brand-border pb-3">
              <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck size={16} className="text-brand-red" />
                Refine Search
              </h4>
              <button
                onClick={handleResetFilters}
                className="text-[10px] text-brand-red hover:underline font-extrabold uppercase cursor-pointer"
              >
                Reset
              </button>
            </div>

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
                className="w-full h-10 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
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
                className="w-full h-10 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
              >
                <option value="">All Fuels</option>
                {uniqueFuels.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            {/* Certified toggle */}
            <label className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer select-none">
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
                            <span className="text-brand-dark font-extrabold">{car.kmDriven.toLocaleString()} km</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-brand-muted/70 font-semibold mb-0.5">Fuel</span>
                            <span className="text-brand-dark font-extrabold">{car.fuel}</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-brand-muted/70 font-semibold mb-0.5">Transmission</span>
                            <span className="text-brand-dark font-extrabold">{car.transmission}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 border-t border-brand-border mt-4 flex items-center justify-between">
                      <span className="text-[10px] text-brand-muted font-bold">1st Owner</span>
                      <button
                        onClick={() => onRequestEnquiry(`${car.year} ${car.brand} ${car.model}`, car.variant)}
                        className="bg-brand-dark hover:bg-brand-red text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 my-10 shadow-premium">
                <h3 className="text-base font-extrabold text-brand-dark uppercase tracking-wide">No pre-owned cars found</h3>
                <p className="text-xs text-brand-muted font-medium">No results matched in {activeCity}. Adjust budget filters, brands, or check another city.</p>
                <button 
                  onClick={handleResetFilters}
                  className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold px-6 py-3 rounded-xl uppercase tracking-wider cursor-pointer w-full"
                >
                  Reset filters
                </button>
              </div>
            )}
          </main>

        </div>

      </div>

      {/* --- MOBILE FILTERS BOTTOM SHEET DRAWER (PRD 24) --- */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-[88vw] max-w-md bg-white h-full flex flex-col shadow-2xl relative animate-slide-right animate-duration-300">
            
            {/* Header */}
            <div className="p-4 border-b border-brand-border flex items-center justify-between">
              <span className="font-extrabold text-sm uppercase tracking-wider text-brand-dark flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-brand-red" />
                Refine Search
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetFilters}
                  className="text-[10px] text-brand-muted hover:text-brand-red font-extrabold uppercase px-2 py-1"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="text-brand-muted hover:text-brand-red p-2.5"
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Scrollable Filters Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 text-left">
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

              <hr className="border-brand-border" />

              {/* Brand Dropdown */}
              <div>
                <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-2">Brand</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
                >
                  <option value="">All Brands</option>
                  {uniqueBrands.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              <hr className="border-brand-border" />

              {/* Fuel dropdown */}
              <div>
                <label className="block text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-2">Fuel Type</label>
                <select
                  value={selectedFuel}
                  onChange={(e) => setSelectedFuel(e.target.value)}
                  className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
                >
                  <option value="">All Fuels</option>
                  {uniqueFuels.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <hr className="border-brand-border" />

              {/* Certified toggle */}
              <label className="flex items-center gap-3 text-xs font-bold text-brand-dark cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyCertified}
                  onChange={(e) => setOnlyCertified(e.target.checked)}
                  className="accent-brand-red rounded border-brand-border h-4 w-4"
                />
                <span>Certified Vehicles Only</span>
              </label>
            </div>

            {/* Sticky bottom results button */}
            <div className="p-4 border-t border-brand-border bg-white shadow-premium">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full h-12 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
              >
                Show {filteredList.length} Verified Cars
              </button>
            </div>
          </div>
          
          {/* Backdrop Tap area to close */}
          <div className="flex-1" onClick={() => setIsMobileFilterOpen(false)}></div>
        </div>
      )}

    </div>
  );
};
