import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, ShieldCheck, Search } from 'lucide-react';
import { vehiclesData } from '../../data/vehicles';

export const DiscoveryTabs: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'car' | 'bike' | 'used'>('car');

  // Filter selection states
  const [brand, setBrand] = useState('');
  const [budget, setBudget] = useState('');
  const [bodyType, setBodyType] = useState('');
  const [fuelType, setFuelType] = useState('');

  // Extract unique brands based on category
  const brands = Array.from(
    new Set(
      vehiclesData
        .filter((v) => (activeTab === 'used' ? v.category === 'car' : v.category === activeTab))
        .map((v) => v.brand)
    )
  );

  // Body types
  const carBodyTypes = ['SUV', 'Hatchback', 'Sedan', 'Coupe'];
  const bikeBodyTypes = ['Cruiser', 'Sports', 'Scooter'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    let path = activeTab === 'car' ? '/cars?' : activeTab === 'bike' ? '/bikes?' : '/used-cars?';
    
    if (brand) path += `brand=${encodeURIComponent(brand)}&`;
    if (bodyType) path += `bodyType=${encodeURIComponent(bodyType)}&`;
    if (fuelType) path += `fuel=${encodeURIComponent(fuelType)}&`;
    
    if (budget) {
      if (activeTab === 'bike') {
        // Bike budgets
        if (budget === '1') path += 'maxPrice=1.5&';
        else if (budget === '2') path += 'minPrice=1.5&maxPrice=2.5&';
        else if (budget === '3') path += 'minPrice=2.5&';
      } else {
        // Car budgets
        if (budget === '1') path += 'maxPrice=10&';
        else if (budget === '2') path += 'minPrice=10&maxPrice=15&';
        else if (budget === '3') path += 'minPrice=15&maxPrice=25&';
        else if (budget === '4') path += 'minPrice=25&';
      }
    }

    // Trim trailing & or ?
    if (path.endsWith('&') || path.endsWith('?')) {
      path = path.slice(0, -1);
    }
    navigate(path);
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto bg-white rounded-3xl shadow-premium border border-brand-border p-6 md:p-8 select-none">
      
      {/* Tabs list */}
      <div className="flex border-b border-brand-border mb-6">
        <button
          onClick={() => { setActiveTab('car'); setBrand(''); setBudget(''); setBodyType(''); setFuelType(''); }}
          className={`flex items-center gap-2 pb-4 px-6 text-sm font-extrabold cursor-pointer border-b-2 transition-all ${
            activeTab === 'car' ? 'border-brand-red text-brand-red' : 'border-transparent text-brand-muted hover:text-brand-dark'
          }`}
        >
          <Car size={18} />
          <span>New Cars</span>
        </button>

        <button
          onClick={() => { setActiveTab('bike'); setBrand(''); setBudget(''); setBodyType(''); setFuelType(''); }}
          className={`flex items-center gap-2 pb-4 px-6 text-sm font-extrabold cursor-pointer border-b-2 transition-all ${
            activeTab === 'bike' ? 'border-brand-red text-brand-red' : 'border-transparent text-brand-muted hover:text-brand-dark'
          }`}
        >
          {/* Custom inline rendering of bike icon as Lucide does not have direct Motorbike */}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M12 18V8a2 2 0 0 0-2-2H8M16 12l-4-4M19 18v-6h-4"/></svg>
          <span>New Bikes</span>
        </button>

        <button
          onClick={() => { setActiveTab('used'); setBrand(''); setBudget(''); setBodyType(''); setFuelType(''); }}
          className={`flex items-center gap-2 pb-4 px-6 text-sm font-extrabold cursor-pointer border-b-2 transition-all ${
            activeTab === 'used' ? 'border-brand-red text-brand-red' : 'border-transparent text-brand-muted hover:text-brand-dark'
          }`}
        >
          <ShieldCheck size={18} />
          <span>Used Cars</span>
        </button>
      </div>

      {/* Filter Options Form */}
      <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        
        {/* Brand Selector */}
        <div>
          <label className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-2">
            Select Brand
          </label>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red focus:bg-white"
          >
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Budget Selector */}
        <div>
          <label className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-2">
            Budget
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red focus:bg-white"
          >
            <option value="">Select Budget</option>
            {activeTab === 'bike' ? (
              <>
                <option value="1">Under ₹1.5 Lakh</option>
                <option value="2">₹1.5 Lakh - ₹2.5 Lakh</option>
                <option value="3">₹2.5 Lakh+</option>
              </>
            ) : (
              <>
                <option value="1">Under ₹10 Lakh</option>
                <option value="2">₹10 Lakh - ₹15 Lakh</option>
                <option value="3">₹15 Lakh - ₹25 Lakh</option>
                <option value="4">₹25 Lakh+</option>
              </>
            )}
          </select>
        </div>

        {/* Body Style Selector */}
        <div>
          <label className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-2">
            Body Type
          </label>
          <select
            value={bodyType}
            onChange={(e) => setBodyType(e.target.value)}
            className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red focus:bg-white"
          >
            <option value="">Select Type</option>
            {activeTab === 'bike'
              ? bikeBodyTypes.map((t) => <option key={t} value={t}>{t}</option>)
              : carBodyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Fuel Type / Charging Speed Selector */}
        <div>
          <label className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-2">
            Fuel Type
          </label>
          <select
            value={fuelType}
            onChange={(e) => setFuelType(e.target.value)}
            className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-semibold text-brand-dark focus:outline-none focus:border-brand-red focus:bg-white"
          >
            <option value="">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric (EV)</option>
            {activeTab !== 'bike' && (
              <>
                <option value="CNG">CNG</option>
                <option value="Hybrid">Hybrid</option>
              </>
            )}
          </select>
        </div>

        {/* Search Submit CTA Button */}
        <button
          type="submit"
          className="w-full h-11 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all hover:-translate-y-0.5"
        >
          <Search size={14} />
          <span>Find Vehicle</span>
        </button>

      </form>
    </div>
  );
};
