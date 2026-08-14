import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { vehiclesData } from '../data/vehicles';
import type { Vehicle } from '../data/vehicles';
import { useLocation } from '../context/LocationContext';
import { GitCompare, Sparkles, ArrowLeft } from 'lucide-react';

interface ComparisonProps {
  onRequestEnquiry: (vehicleName: string, variantName?: string) => void;
}

export const Comparison: React.FC<ComparisonProps> = ({ onRequestEnquiry }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { city, getOnRoadPriceBreakdown } = useLocation();

  const id1 = searchParams.get('id1') || '';
  const id2 = searchParams.get('id2') || '';

  // Selection state overrides
  const [selectId1, setSelectId1] = useState(id1);
  const [selectId2, setSelectId2] = useState(id2);

  // Sync state with URL params
  useEffect(() => {
    setSelectId1(id1);
    setSelectId2(id2);
  }, [id1, id2]);

  const vehicle1 = vehiclesData.find((v) => v.id === selectId1);
  const vehicle2 = vehiclesData.find((v) => v.id === selectId2);

  const activeCategory = vehicle1 ? vehicle1.category : 'car';
  const availableOptions = vehiclesData.filter(v => v.category === activeCategory && !v.isUpcoming);

  const handleSwapSelection = (slot: 1 | 2, value: string) => {
    if (slot === 1) {
      setSelectId1(value);
      setSearchParams({ id1: value, id2: selectId2 });
    } else {
      setSelectId2(value);
      setSearchParams({ id1: selectId1, id2: value });
    }
  };

  const getOnRoadEstimate = (v: Vehicle) => {
    return getOnRoadPriceBreakdown(v.priceMin, v.category).total;
  };

  // Helper helper to highlight winners. Returns 'v1' or 'v2' or null
  const evaluateWinner = (key: 'mileage' | 'power' | 'boot' | 'safety' | 'price') => {
    if (!vehicle1 || !vehicle2) return null;

    if (key === 'price') {
      // Lower price is winner
      return vehicle1.priceMin < vehicle2.priceMin ? 'v1' : 'v2';
    }

    if (key === 'mileage') {
      const getVal = (v: Vehicle) => parseFloat((v.mileageRange || '').replace(/[^\d.]/g, '')) || 0;
      return getVal(vehicle1) > getVal(vehicle2) ? 'v1' : 'v2';
    }

    if (key === 'power') {
      const getVal = (v: Vehicle) => parseFloat((v.specifications.engine?.power || '').replace(/[^\d.]/g, '')) || 0;
      return getVal(vehicle1) > getVal(vehicle2) ? 'v1' : 'v2';
    }

    if (key === 'boot') {
      const getVal = (v: Vehicle) => parseFloat((v.specifications.dimensions?.bootSpace || '').replace(/[^\d.]/g, '')) || 0;
      return getVal(vehicle1) > getVal(vehicle2) ? 'v1' : 'v2';
    }

    if (key === 'safety') {
      const getVal = (v: Vehicle) => parseFloat((v.specifications.safety?.ncapRating || '').replace(/[^\d.]/g, '')) || 0;
      return getVal(vehicle1) > getVal(vehicle2) ? 'v1' : 'v2';
    }

    return null;
  };

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8 select-none text-left space-y-8 animate-fade-in">
      
      {/* Header back button */}
      <div>
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs text-brand-muted hover:text-brand-red font-bold uppercase cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
      </div>

      <div className="flex items-center gap-3 border-b border-brand-border pb-6">
        <div className="bg-brand-red/10 p-2.5 rounded-xl text-brand-red">
          <GitCompare size={24} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-dark uppercase tracking-tight">
            Vehicle Specification Comparison
          </h1>
          <p className="text-xs text-brand-muted mt-1 font-semibold">
            Review side-by-side variant parameters, dimensional differences, and highlighted winner metrics
          </p>
        </div>
      </div>

      {/* 1. SELECTORS & CARDS HEADER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* Helper Instructions card */}
        <div className="bg-brand-dark text-white rounded-3xl p-6 flex flex-col justify-between border border-white/10 shadow-premium">
          <div className="space-y-3">
            <span className="text-[9px] bg-brand-red text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit">
              MATCH ENGINE
            </span>
            <h3 className="font-extrabold text-base leading-snug">Compare Parameters</h3>
            <p className="text-[11px] text-white/60 leading-relaxed font-semibold">
              Swap models below using the dropdowns. Highlights indicate superior metrics for power, mileage, cargo, and pricing.
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-brand-red">
            <Sparkles size={14} className="animate-spin" />
            <span>Smart Winner Highlight active</span>
          </div>
        </div>

        {/* Slot 1 Selector & Card */}
        <div className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium flex flex-col justify-between">
          <div className="space-y-4">
            <select
              value={selectId1}
              onChange={(e) => handleSwapSelection(1, e.target.value)}
              className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red"
            >
              <option value="">-- Select Model 1 --</option>
              {availableOptions.map((v) => (
                <option key={v.id} value={v.id} disabled={v.id === selectId2}>
                  {v.brand} {v.model}
                </option>
              ))}
            </select>

            {vehicle1 ? (
              <div className="space-y-3 animate-fade-in">
                <div className="aspect-[16/10] bg-brand-light rounded-xl overflow-hidden shadow">
                  <img src={vehicle1.image} alt={vehicle1.model} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-extrabold text-sm text-brand-dark leading-none">{vehicle1.brand} {vehicle1.model}</h4>
                <p className="text-xs text-brand-red font-extrabold">₹{vehicle1.priceMin} - ₹{vehicle1.priceMax} Lakh</p>
              </div>
            ) : (
              <div className="aspect-[16/10] bg-brand-light rounded-xl border border-dashed border-brand-muted/30 flex items-center justify-center text-xs text-brand-muted font-bold uppercase tracking-wider">
                Select Model 1
              </div>
            )}
          </div>

          {vehicle1 && (
            <button
              onClick={() => onRequestEnquiry(vehicle1.brand + ' ' + vehicle1.model)}
              className="w-full mt-5 bg-brand-dark hover:bg-brand-red text-white py-2 rounded-xl text-xs font-bold uppercase transition-colors"
            >
              Enquire for Offer
            </button>
          )}
        </div>

        {/* Slot 2 Selector & Card */}
        <div className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium flex flex-col justify-between">
          <div className="space-y-4">
            <select
              value={selectId2}
              onChange={(e) => handleSwapSelection(2, e.target.value)}
              className="w-full h-11 px-3 border border-brand-border bg-brand-light rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red"
            >
              <option value="">-- Select Model 2 --</option>
              {availableOptions.map((v) => (
                <option key={v.id} value={v.id} disabled={v.id === selectId1}>
                  {v.brand} {v.model}
                </option>
              ))}
            </select>

            {vehicle2 ? (
              <div className="space-y-3 animate-fade-in">
                <div className="aspect-[16/10] bg-brand-light rounded-xl overflow-hidden shadow">
                  <img src={vehicle2.image} alt={vehicle2.model} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-extrabold text-sm text-brand-dark leading-none">{vehicle2.brand} {vehicle2.model}</h4>
                <p className="text-xs text-brand-red font-extrabold">₹{vehicle2.priceMin} - ₹{vehicle2.priceMax} Lakh</p>
              </div>
            ) : (
              <div className="aspect-[16/10] bg-brand-light rounded-xl border border-dashed border-brand-muted/30 flex items-center justify-center text-xs text-brand-muted font-bold uppercase tracking-wider">
                Select Model 2
              </div>
            )}
          </div>

          {vehicle2 && (
            <button
              onClick={() => onRequestEnquiry(vehicle2.brand + ' ' + vehicle2.model)}
              className="w-full mt-5 bg-brand-dark hover:bg-brand-red text-white py-2 rounded-xl text-xs font-bold uppercase transition-colors"
            >
              Enquire for Offer
            </button>
          )}
        </div>

      </div>

      {/* 2. SPECIFICATION MATRIX COMPARISON TABLES */}
      {vehicle1 && vehicle2 ? (
        <div className="bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium">
          <div className="w-full overflow-x-auto no-scrollbar">
            <table className="w-full text-[13px] text-left border-collapse min-w-[600px]">
              
              {/* Table Column headers */}
              <thead>
                <tr className="bg-brand-light text-brand-dark uppercase tracking-wider text-[11px] font-extrabold border-b border-brand-border">
                  <th className="p-4 w-[40%]">Technical Specification</th>
                  <th className="p-4 w-[30%]">{vehicle1.brand} {vehicle1.model}</th>
                  <th className="p-4 w-[30%]">{vehicle2.brand} {vehicle2.model}</th>
                </tr>
              </thead>

            {/* Table Data */}
            <tbody className="divide-y divide-brand-border font-semibold text-brand-dark">
              
              {/* Category: Pricing */}
              <tr className="bg-brand-light/40"><td colSpan={3} className="p-4 font-black uppercase text-[10px] text-brand-red tracking-widest">Pricing & Valuation</td></tr>
              
              <tr>
                <td className="p-4 text-brand-muted font-semibold">Ex-Showroom Price Range</td>
                <td className={`p-4 ${evaluateWinner('price') === 'v1' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  ₹{vehicle1.priceMin} - ₹{vehicle1.priceMax} Lakh
                </td>
                <td className={`p-4 ${evaluateWinner('price') === 'v2' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  ₹{vehicle2.priceMin} - ₹{vehicle2.priceMax} Lakh
                </td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Estimated On-Road in {city}</td>
                <td className="p-4">₹{getOnRoadEstimate(vehicle1).toFixed(2)} Lakh</td>
                <td className="p-4">₹{getOnRoadEstimate(vehicle2).toFixed(2)} Lakh</td>
              </tr>

              {/* Category: Engine & Drive */}
              <tr className="bg-brand-light/40"><td colSpan={3} className="p-4 font-black uppercase text-[10px] text-brand-red tracking-widest">Engine & Powertrain</td></tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Engine Block / Displacement</td>
                <td className="p-4">{vehicle1.specifications.engine?.type} / {vehicle1.specifications.engine?.displacement}</td>
                <td className="p-4">{vehicle2.specifications.engine?.type} / {vehicle2.specifications.engine?.displacement}</td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Max Power Output</td>
                <td className={`p-4 ${evaluateWinner('power') === 'v1' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  {vehicle1.specifications.engine?.power}
                </td>
                <td className={`p-4 ${evaluateWinner('power') === 'v2' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  {vehicle2.specifications.engine?.power}
                </td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Fuel Types Offered</td>
                <td className="p-4">{vehicle1.fuelTypes.join(' / ')}</td>
                <td className="p-4">{vehicle2.fuelTypes.join(' / ')}</td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Certified Mileage / Economy</td>
                <td className={`p-4 ${evaluateWinner('mileage') === 'v1' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  {vehicle1.mileageRange}
                </td>
                <td className={`p-4 ${evaluateWinner('mileage') === 'v2' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  {vehicle2.mileageRange}
                </td>
              </tr>

              {/* Category: Exterior & Cargo */}
              <tr className="bg-brand-light/40"><td colSpan={3} className="p-4 font-black uppercase text-[10px] text-brand-red tracking-widest">Dimensions & Cargo Space</td></tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Length x Width x Height</td>
                <td className="p-4">
                  {vehicle1.specifications.dimensions?.length} x {vehicle1.specifications.dimensions?.width} x {vehicle1.specifications.dimensions?.height}
                </td>
                <td className="p-4">
                  {vehicle2.specifications.dimensions?.length} x {vehicle2.specifications.dimensions?.width} x {vehicle2.specifications.dimensions?.height}
                </td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Ground Clearance</td>
                <td className="p-4">{vehicle1.specifications.dimensions?.groundClearance}</td>
                <td className="p-4">{vehicle2.specifications.dimensions?.groundClearance}</td>
              </tr>

              {activeCategory === 'car' && (
                <tr>
                  <td className="p-4 text-brand-muted font-semibold">Boot Space Capacity</td>
                  <td className={`p-4 ${evaluateWinner('boot') === 'v1' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                    {vehicle1.specifications.dimensions?.bootSpace}
                  </td>
                  <td className={`p-4 ${evaluateWinner('boot') === 'v2' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                    {vehicle2.specifications.dimensions?.bootSpace}
                  </td>
                </tr>
              )}

              {/* Category: Safety */}
              <tr className="bg-brand-light/40"><td colSpan={3} className="p-4 font-black uppercase text-[10px] text-brand-red tracking-widest">Safety & Ratings</td></tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Airbags standard</td>
                <td className="p-4">{vehicle1.specifications.safety?.airbags || 'N/A'}</td>
                <td className="p-4">{vehicle2.specifications.safety?.airbags || 'N/A'}</td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">ADAS Level 2 Active Safety</td>
                <td className="p-4">{vehicle1.specifications.safety?.adas ? 'Yes' : 'No'}</td>
                <td className="p-4">{vehicle2.specifications.safety?.adas ? 'Yes' : 'No'}</td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Global NCAP Safety Rating</td>
                <td className={`p-4 ${evaluateWinner('safety') === 'v1' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  {vehicle1.specifications.safety?.ncapRating || 'N/A'}
                </td>
                <td className={`p-4 ${evaluateWinner('safety') === 'v2' ? 'bg-emerald-500/5 text-emerald-700 font-extrabold' : ''}`}>
                  {vehicle2.specifications.safety?.ncapRating || 'N/A'}
                </td>
              </tr>

              {/* Category: Pros & Cons comparison */}
              <tr className="bg-brand-light/40"><td colSpan={3} className="p-4 font-black uppercase text-[10px] text-brand-red tracking-widest">Pros & Cons Checklist</td></tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Key Advantages (Pros)</td>
                <td className="p-4 font-normal">
                  <ul className="list-disc pl-4 space-y-1 text-brand-dark">
                    {vehicle1.pros.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </td>
                <td className="p-4 font-normal">
                  <ul className="list-disc pl-4 space-y-1 text-brand-dark">
                    {vehicle2.pros.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </td>
              </tr>

              <tr>
                <td className="p-4 text-brand-muted font-semibold">Minor Disadvantages (Cons)</td>
                <td className="p-4 font-normal text-brand-muted">
                  <ul className="list-disc pl-4 space-y-1">
                    {vehicle1.cons.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </td>
                <td className="p-4 font-normal text-brand-muted">
                  <ul className="list-disc pl-4 space-y-1">
                    {vehicle2.cons.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </td>
              </tr>

            </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-premium">
          <span className="text-4xl">🚘</span>
          <h3 className="font-extrabold text-lg text-brand-dark">Comparisons Profile Pending</h3>
          <p className="text-xs text-brand-muted leading-relaxed font-semibold">
            Please select two cars or two bikes from the dropdown matrices above to evaluate specifications, pricing splits, and pros/cons.
          </p>
        </div>
      )}

    </div>
  );
};
