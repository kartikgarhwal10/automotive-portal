import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { vehiclesData } from '../data/vehicles';
import { VehicleCard } from '../components/discovery/VehicleCard';
import { Filter, ArrowUpDown, X } from 'lucide-react';

interface VehicleListingProps {
  category: 'car' | 'bike';
}

export const VehicleListing: React.FC<VehicleListingProps> = ({ category }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter states (initialized from search params if present)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    searchParams.getAll('brand').flatMap(b => b.split(','))
  );
  const [selectedFuels, setSelectedFuels] = useState<string[]>(
    searchParams.getAll('fuel').flatMap(f => f.split(','))
  );
  const [selectedTransmissions, setSelectedTransmissions] = useState<string[]>(
    searchParams.getAll('transmission').flatMap(t => t.split(','))
  );
  const [selectedBodyTypes, setSelectedBodyTypes] = useState<string[]>(
    searchParams.getAll('bodyType').flatMap(b => b.split(','))
  );
  const [priceMax, setPriceMax] = useState<number>(
    parseFloat(searchParams.get('maxPrice') || (category === 'bike' ? '5.0' : '40.0'))
  );
  const [selectedSafety, setSelectedSafety] = useState<string>('');

  // Sort State
  const [sortBy, setSortBy] = useState<string>('popular');

  // Mobile Filter Drawer toggle
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Re-sync states when URL parameters change (e.g. from hero search / Navbar clicks)
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setSelectedBrands(searchParams.getAll('brand').flatMap(b => b.split(',')).filter(Boolean));
    setSelectedFuels(searchParams.getAll('fuel').flatMap(f => f.split(',')).filter(Boolean));
    setSelectedTransmissions(searchParams.getAll('transmission').flatMap(t => t.split(',')).filter(Boolean));
    setSelectedBodyTypes(searchParams.getAll('bodyType').flatMap(b => b.split(',')).filter(Boolean));
    
    const maxP = searchParams.get('maxPrice');
    if (maxP) setPriceMax(parseFloat(maxP));
    else setPriceMax(category === 'bike' ? 5.0 : 40.0);
  }, [searchParams, category]);

  // Extract unique filter sets from source database matching active category
  const allVehiclesOfCategory = vehiclesData.filter(v => v.category === category);
  const uniqueBrands = Array.from(new Set(allVehiclesOfCategory.map(v => v.brand)));
  const uniqueFuels = Array.from(new Set(allVehiclesOfCategory.flatMap(v => v.fuelTypes)));
  const uniqueTransmissions = Array.from(new Set(allVehiclesOfCategory.flatMap(v => v.transmissions)));

  // Filter application logic
  const getFilteredVehicles = () => {
    let list = [...allVehiclesOfCategory];

    // Search keyword
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(v => 
        v.brand.toLowerCase().includes(q) || 
        v.model.toLowerCase().includes(q) ||
        `${v.brand} ${v.model}`.toLowerCase().includes(q)
      );
    }

    // Brands checkbox
    if (selectedBrands.length > 0) {
      list = list.filter(v => selectedBrands.includes(v.brand));
    }

    // Fuel checkbox
    if (selectedFuels.length > 0) {
      list = list.filter(v => v.fuelTypes.some(f => selectedFuels.includes(f)));
    }

    // Transmission checkbox
    if (selectedTransmissions.length > 0) {
      list = list.filter(v => v.transmissions.some(t => selectedTransmissions.includes(t)));
    }

    // Body Types checkbox
    if (selectedBodyTypes.length > 0) {
      list = list.filter(v => selectedBodyTypes.includes(v.bodyType));
    }

    // Price Max Slider
    list = list.filter(v => v.priceMin <= priceMax);

    // Safety NCAP Rating
    if (selectedSafety) {
      list = list.filter(v => v.specifications.safety?.ncapRating.includes(selectedSafety));
    }

    // Sort mappings
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.priceMin - b.priceMin);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.priceMin - a.priceMin);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      // default: popular / upcoming first
      list.sort((a, b) => {
        if (a.isUpcoming && !b.isUpcoming) return 1;
        if (!a.isUpcoming && b.isUpcoming) return -1;
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      });
    }

    return list;
  };

  const filteredList = getFilteredVehicles();

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleFuelChange = (fuel: string) => {
    setSelectedFuels(prev => 
      prev.includes(fuel) ? prev.filter(f => f !== fuel) : [...prev, fuel]
    );
  };

  const handleTransmissionChange = (trans: string) => {
    setSelectedTransmissions(prev => 
      prev.includes(trans) ? prev.filter(t => t !== trans) : [...prev, trans]
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedFuels([]);
    setSelectedTransmissions([]);
    setSelectedBodyTypes([]);
    setPriceMax(category === 'bike' ? 5.0 : 40.0);
    setSelectedSafety('');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8 select-none">
      
      {/* Title Header area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-border pb-6 mb-8 gap-4 text-left">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-dark uppercase tracking-tight">
            New {category === 'car' ? 'Cars' : 'Bikes'} in India
          </h1>
          <p className="text-xs text-brand-muted mt-1 font-semibold">
            Showing {filteredList.length} of {allVehiclesOfCategory.length} models matching your specifications
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-brand-muted font-bold uppercase tracking-wider flex items-center gap-1.5">
            <ArrowUpDown size={14} />
            Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-10 px-3 bg-white border border-brand-border rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red cursor-pointer"
          >
            <option value="popular">Popularity & Launches</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Expert Rating</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* --- DESKTOP FILTER SIDEBAR --- */}
        <aside className="hidden lg:block space-y-6 text-left border-r border-brand-border pr-6">
          <div className="flex justify-between items-center pb-4 border-b border-brand-border">
            <h3 className="font-extrabold text-sm text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
              <Filter size={16} />
              Filters
            </h3>
            <button 
              onClick={clearAllFilters}
              className="text-[10px] text-brand-red hover:underline font-extrabold uppercase cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Price range slider */}
          <div>
            <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-3">Price Budget</h4>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-brand-muted">Max Ex-Showroom</span>
              <span className="text-brand-red font-bold">₹{priceMax.toFixed(2)} Lakh</span>
            </div>
            <input
              type="range"
              min={category === 'bike' ? 1.0 : 5.0}
              max={category === 'bike' ? 5.0 : 40.0}
              step={category === 'bike' ? 0.1 : 0.5}
              value={priceMax}
              onChange={(e) => setPriceMax(parseFloat(e.target.value))}
              className="w-full h-1 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
            />
            <div className="flex justify-between text-[10px] text-brand-muted font-bold mt-1">
              <span>₹{category === 'bike' ? '1.0L' : '5.0L'}</span>
              <span>₹{category === 'bike' ? '5.0L' : '40.0L'}</span>
            </div>
          </div>

          <hr className="border-brand-border" />

          {/* Brand checkbox selection */}
          <div>
            <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-3">Brands</h4>
            <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
              {uniqueBrands.map((b) => (
                <label key={b} className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(b)}
                    onChange={() => handleBrandChange(b)}
                    className="accent-brand-red rounded border-brand-border h-4 w-4"
                  />
                  <span>{b}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="border-brand-border" />

          {/* Fuel selection */}
          <div>
            <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-3">Fuel Type</h4>
            <div className="space-y-2.5">
              {uniqueFuels.map((f) => (
                <label key={f} className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedFuels.includes(f)}
                    onChange={() => handleFuelChange(f)}
                    className="accent-brand-red rounded border-brand-border h-4 w-4"
                  />
                  <span>{f}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="border-brand-border" />

          {/* Transmission selection */}
          <div>
            <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-3">Transmission</h4>
            <div className="space-y-2.5">
              {uniqueTransmissions.map((t) => (
                <label key={t} className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedTransmissions.includes(t)}
                    onChange={() => handleTransmissionChange(t)}
                    className="accent-brand-red rounded border-brand-border h-4 w-4"
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Safety Star details for cars */}
          {category === 'car' && (
            <>
              <hr className="border-brand-border" />
              <div>
                <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-3">Safety Rating</h4>
                <div className="space-y-2">
                  {[
                    { label: '5 Star rated (GNCAP)', value: '5 Star' },
                    { label: '3 Star rated', value: '3 Star' }
                  ].map((safety) => (
                    <label key={safety.value} className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer select-none">
                      <input
                        type="radio"
                        name="safety-group"
                        checked={selectedSafety === safety.value}
                        onChange={() => setSelectedSafety(safety.value)}
                        className="accent-brand-red rounded border-brand-border h-4 w-4"
                      />
                      <span>{safety.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

        </aside>

        {/* --- RESULTS GRID --- */}
        <main className="lg:col-span-3">
          {filteredList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredList.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 my-10 shadow-premium">
              <span className="text-4xl">🔍</span>
              <h3 className="font-extrabold text-lg text-brand-dark">No Vehicles Found</h3>
              <p className="text-xs text-brand-muted leading-relaxed font-semibold">
                We couldn't find any {category === 'car' ? 'cars' : 'bikes'} matching your current filter filters. Try increasing your budget or clearing tags.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-brand-red hover:bg-brand-red-hover text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>

      </div>

      {/* --- STICKY MOBILE FILTER BUTTONS (Fixed bottom/sticky) --- */}
      <div className="lg:hidden fixed bottom-20 left-4 right-4 z-20 flex gap-3 select-none">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex-1 h-12 bg-brand-dark hover:bg-brand-red text-white flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider rounded-full shadow-lg border border-white/10 cursor-pointer"
        >
          <Filter size={14} />
          <span>Filters ({selectedBrands.length + selectedFuels.length + selectedTransmissions.length + (selectedSafety ? 1 : 0)})</span>
        </button>
      </div>

      {/* --- MOBILE COLLAPSIBLE DRAWER FILTER MENU --- */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-[85vw] max-w-sm bg-white h-full flex flex-col shadow-2xl relative animate-slide-left animate-duration-300">
            {/* Drawer Header */}
            <div className="p-4 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                <Filter size={16} />
                Filters
              </h3>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="text-brand-muted hover:text-brand-red p-1 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer filters layout content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 text-left">
              {/* Price range */}
              <div>
                <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-2">Price Budget</h4>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-brand-red font-bold">₹{priceMax.toFixed(2)} Lakh</span>
                </div>
                <input
                  type="range"
                  min={category === 'bike' ? 1.0 : 5.0}
                  max={category === 'bike' ? 5.0 : 40.0}
                  step={category === 'bike' ? 0.1 : 0.5}
                  value={priceMax}
                  onChange={(e) => setPriceMax(parseFloat(e.target.value))}
                  className="w-full h-1 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
                />
              </div>

              {/* Brands selection */}
              <div>
                <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-2">Brands</h4>
                <div className="space-y-2">
                  {uniqueBrands.map((b) => (
                    <label key={b} className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(b)}
                        onChange={() => handleBrandChange(b)}
                        className="accent-brand-red rounded border-brand-border h-4 w-4"
                      />
                      <span>{b}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fuel types */}
              <div>
                <h4 className="text-xs font-extrabold text-brand-dark uppercase tracking-wider mb-2">Fuel Type</h4>
                <div className="space-y-2">
                  {uniqueFuels.map((f) => (
                    <label key={f} className="flex items-center gap-2 text-xs font-semibold text-brand-dark cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFuels.includes(f)}
                        onChange={() => handleFuelChange(f)}
                        className="accent-brand-red rounded border-brand-border h-4 w-4"
                      />
                      <span>{f}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Apply actions */}
            <div className="p-4 border-t border-brand-border flex gap-3 bg-brand-light">
              <button
                onClick={clearAllFilters}
                className="flex-1 h-11 border border-brand-border rounded-xl text-xs font-bold text-brand-dark uppercase tracking-wider bg-white cursor-pointer"
              >
                Clear
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 h-11 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
