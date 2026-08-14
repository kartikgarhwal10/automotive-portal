import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vehiclesData } from '../../data/vehicles';
import { GitCompare, HelpCircle, ArrowRight } from 'lucide-react';

export const CompareWidget: React.FC = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState<'car' | 'bike'>('car');
  
  // Selection states
  const [vehicleId1, setVehicleId1] = useState('');
  const [vehicleId2, setVehicleId2] = useState('');

  // Filter vehicles matching active category
  const filteredVehicles = vehiclesData.filter(v => v.category === category && !v.isUpcoming);

  const handleCompareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (vehicleId1 && vehicleId2) {
      navigate(`/compare?id1=${vehicleId1}&id2=${vehicleId2}`);
    }
  };

  const getSelectedVehicleObj = (id: string) => {
    return filteredVehicles.find(v => v.id === id);
  };

  const selected1 = getSelectedVehicleObj(vehicleId1);
  const selected2 = getSelectedVehicleObj(vehicleId2);

  return (
    <div className="bg-white border border-brand-border rounded-3xl shadow-premium p-6 md:p-8 select-none">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-red/10 p-2.5 rounded-xl text-brand-red">
          <GitCompare size={22} />
        </div>
        <div>
          <h3 className="font-extrabold text-lg text-brand-dark tracking-tight">
            Compare Cars & Bikes
          </h3>
          <p className="text-xs text-brand-muted">
            Compare pricing, specs, features, pros/cons, and find the winner
          </p>
        </div>
      </div>

      {/* Category selector */}
      <div className="flex bg-brand-light p-1 rounded-xl w-fit mb-6">
        <button
          onClick={() => { setCategory('car'); setVehicleId1(''); setVehicleId2(''); }}
          className={`px-6 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            category === 'car' ? 'bg-brand-red text-white shadow-md' : 'text-brand-muted hover:text-brand-dark'
          }`}
        >
          Cars
        </button>
        <button
          onClick={() => { setCategory('bike'); setVehicleId1(''); setVehicleId2(''); }}
          className={`px-6 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            category === 'bike' ? 'bg-brand-red text-white shadow-md' : 'text-brand-muted hover:text-brand-dark'
          }`}
        >
          Bikes
        </button>
      </div>

      <form onSubmit={handleCompareSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
          
          {/* Dropdown 1 */}
          <div className="md:col-span-2 border border-brand-border rounded-2xl p-4 bg-brand-light flex flex-col justify-between h-40">
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-2">
                Select Vehicle 1
              </label>
              <select
                value={vehicleId1}
                onChange={(e) => setVehicleId1(e.target.value)}
                className="w-full h-11 px-3 border border-brand-border bg-white rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red"
              >
                <option value="">-- Select Model --</option>
                {filteredVehicles.map((v) => (
                  <option key={v.id} value={v.id} disabled={v.id === vehicleId2}>
                    {v.brand} {v.model}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Visual representation */}
            {selected1 ? (
              <div className="flex items-center gap-3 mt-2 animate-fade-in">
                <img src={selected1.image} alt={selected1.model} className="w-14 h-9 object-cover rounded shadow" />
                <div className="text-left leading-none">
                  <span className="text-xs font-extrabold text-brand-dark">{selected1.brand} {selected1.model}</span>
                  <span className="text-[10px] text-brand-red font-bold block mt-1">₹{selected1.priceMin}L onwards</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-2 text-brand-muted/60 text-xs font-semibold">
                <HelpCircle size={18} />
                <span>No selection</span>
              </div>
            )}
          </div>

          {/* VS Divider */}
          <div className="flex justify-center select-none font-black text-2xl text-brand-muted/30 tracking-widest italic md:col-span-1">
            VS
          </div>

          {/* Dropdown 2 */}
          <div className="md:col-span-2 border border-brand-border rounded-2xl p-4 bg-brand-light flex flex-col justify-between h-40">
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-2">
                Select Vehicle 2
              </label>
              <select
                value={vehicleId2}
                onChange={(e) => setVehicleId2(e.target.value)}
                className="w-full h-11 px-3 border border-brand-border bg-white rounded-xl text-xs font-bold text-brand-dark focus:outline-none focus:border-brand-red"
              >
                <option value="">-- Select Model --</option>
                {filteredVehicles.map((v) => (
                  <option key={v.id} value={v.id} disabled={v.id === vehicleId1}>
                    {v.brand} {v.model}
                  </option>
                ))}
              </select>
            </div>

            {/* Visual representation */}
            {selected2 ? (
              <div className="flex items-center gap-3 mt-2 animate-fade-in">
                <img src={selected2.image} alt={selected2.model} className="w-14 h-9 object-cover rounded shadow" />
                <div className="text-left leading-none">
                  <span className="text-xs font-extrabold text-brand-dark">{selected2.brand} {selected2.model}</span>
                  <span className="text-[10px] text-brand-red font-bold block mt-1">₹{selected2.priceMin}L onwards</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-2 text-brand-muted/60 text-xs font-semibold">
                <HelpCircle size={18} />
                <span>No selection</span>
              </div>
            )}
          </div>

        </div>

        <button
          type="submit"
          disabled={!vehicleId1 || !vehicleId2}
          className="w-full h-11 bg-brand-dark hover:bg-brand-red disabled:bg-brand-muted/20 disabled:text-brand-muted/40 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Compare Now</span>
          <ArrowRight size={14} />
        </button>
      </form>
    </div>
  );
};
