import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { vehiclesData } from '../data/vehicles';
import type { Variant } from '../data/vehicles';
import { useLocation } from '../context/LocationContext';
import { useGarage } from '../context/GarageContext';
import { 
  Star, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Activity, 
  Settings, 
  Maximize
} from 'lucide-react';

interface VehicleDetailProps {
  onRequestEnquiry: (vehicleName: string, variantName?: string) => void;
}

export const VehicleDetail: React.FC<VehicleDetailProps> = ({ onRequestEnquiry }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { city, getOnRoadPriceBreakdown } = useLocation();
  const { addToCompare, toggleWishlist, isInWishlist, addToRecentlyViewed } = useGarage();

  const vehicle = vehiclesData.find((v) => v.slug === slug);

  // Scroll targets refs
  const overviewRef = useRef<HTMLDivElement>(null);
  const variantsRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);

  // States
  const [activeTab, setActiveTab] = useState<'overview' | 'variants' | 'specs' | 'reviews'>('overview');
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [activeImage, setActiveImage] = useState('');
  const [expandedSpecGroup, setExpandedSpecGroup] = useState<string | null>('engine');

  // Track recently viewed
  useEffect(() => {
    if (vehicle) {
      addToRecentlyViewed(vehicle.id);
      setActiveImage(vehicle.image);
      if (vehicle.variants.length > 0) {
        setSelectedVariant(vehicle.variants[0]);
      }
    }
  }, [vehicle]);

  if (!vehicle) {
    return (
      <div className="max-w-[1300px] mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-brand-dark">Vehicle Profile Not Found</h2>
        <p className="text-xs text-brand-muted mt-2">The requested model slug does not exist in the active catalogue database.</p>
        <Link to="/cars" className="mt-4 bg-brand-red text-white px-6 py-2 rounded-xl text-xs font-bold inline-block">
          Go Back
        </Link>
      </div>
    );
  }

  const isSaved = isInWishlist(vehicle.id);

  // On-road calculations
  const priceBreakdown = selectedVariant 
    ? getOnRoadPriceBreakdown(selectedVariant.priceExShowroom, vehicle.category)
    : getOnRoadPriceBreakdown(vehicle.priceMin, vehicle.category);

  const handleCompareClick = () => {
    const res = addToCompare(vehicle.id);
    alert(res.message);
    if (res.success) {
      navigate('/compare');
    }
  };

  const handleScrollToSection = (section: 'overview' | 'variants' | 'specs' | 'reviews', ref: React.RefObject<HTMLDivElement | null>) => {
    setActiveTab(section);
    if (ref.current) {
      const headerOffset = 100;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Find 3 similar price/category vehicles
  const similarVehicles = vehiclesData
    .filter((v) => v.category === vehicle.category && v.id !== vehicle.id && !v.isUpcoming)
    .slice(0, 3);

  return (
    <div className="space-y-8 pb-24 text-left select-none animate-fade-in">
      
      {/* 1. BREADCRUMBS & MAIN SPECS HEADER */}
      <section className="bg-white border-b border-brand-border py-6">
        <div className="max-w-[1300px] mx-auto px-4">
          <div className="text-[11px] text-brand-muted font-bold uppercase tracking-wider mb-3">
            <Link to="/" className="hover:text-brand-red">Home</Link>
            <span className="mx-2">•</span>
            <Link to={`/${vehicle.category}s`} className="hover:text-brand-red">{vehicle.category}s</Link>
            <span className="mx-2">•</span>
            <span className="text-brand-dark">{vehicle.brand} {vehicle.model}</span>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-black text-brand-dark leading-none">
                  {vehicle.brand} {vehicle.model}
                </h1>
                <div className="flex items-center gap-1 bg-brand-light px-2 py-0.5 rounded text-xs font-extrabold text-brand-dark">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  <span>{vehicle.rating}</span>
                </div>
              </div>
              <p className="text-xs text-brand-muted mt-1 font-semibold">
                Variant ex-showroom range: ₹{vehicle.priceMin} Lakh - ₹{vehicle.priceMax} Lakh
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => toggleWishlist(vehicle.id)}
                className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSaved ? 'bg-brand-red/10 border-brand-red text-brand-red' : 'border-brand-border bg-white text-brand-dark hover:bg-brand-light'
                }`}
              >
                {isSaved ? '♥ Saved in Garage' : '♡ Add to Garage'}
              </button>
              <button
                onClick={handleCompareClick}
                className="px-4 py-2 bg-brand-dark hover:bg-brand-red text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Compare Specs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY ANCHOR NAVIGATION TABS */}
      <section className="sticky top-[60px] z-30 bg-brand-dark text-white text-xs font-bold uppercase tracking-wider select-none">
        <div className="max-w-[1300px] mx-auto px-4 flex overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Overview', ref: overviewRef },
            { id: 'variants', label: 'Price & Variants', ref: variantsRef },
            { id: 'specs', label: 'Specifications', ref: specsRef },
            { id: 'reviews', label: 'Reviews', ref: reviewsRef }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleScrollToSection(tab.id as any, tab.ref)}
              className={`h-11 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id ? 'border-brand-red text-brand-red' : 'border-transparent text-white/70 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-[1300px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT COLUMN: Main vehicle details */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Section: Overview (Image Gallery) */}
          <div ref={overviewRef} className="space-y-6">
            <div className="bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium p-4 md:p-6">
              
              {/* Featured View */}
              <div className="aspect-[16/10] bg-brand-light rounded-2xl overflow-hidden mb-4 relative">
                <img src={activeImage} alt={vehicle.model} className="w-full h-full object-cover" />
                <span className="absolute bottom-3 right-3 bg-brand-dark/80 text-white text-[10px] font-extrabold px-3 py-1 rounded-full backdrop-blur-sm z-10 select-none">
                  {vehicle.images.indexOf(activeImage) + 1} / {vehicle.images.length}
                </span>
              </div>

              {/* Thumbnails list */}
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {vehicle.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 md:w-24 aspect-[16/10] bg-brand-light rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                      activeImage === imgUrl ? 'border-brand-red scale-98 shadow' : 'border-transparent opacity-80'
                    }`}
                  >
                    <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

            </div>

            {/* Description card */}
            <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 space-y-4 shadow-premium">
              <h3 className="font-extrabold text-lg text-brand-dark">About {vehicle.brand} {vehicle.model}</h3>
              <p className="text-xs md:text-sm text-brand-muted leading-relaxed font-semibold">
                {vehicle.shortDescription}
              </p>
              
              {/* Features bullets grid */}
              <div className="grid grid-cols-2 gap-3 text-xs font-bold text-brand-dark pt-2">
                {vehicle.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros and cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-3xl p-6 shadow-premium">
                <h4 className="font-extrabold text-sm text-emerald-700 mb-3 uppercase tracking-wider">Pros (What We Like)</h4>
                <ul className="space-y-2 text-xs font-semibold text-brand-dark">
                  {vehicle.pros.map((pro, i) => <li key={i} className="flex items-start gap-2">✓ <span>{pro}</span></li>)}
                </ul>
              </div>

              <div className="bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 shadow-premium">
                <h4 className="font-extrabold text-sm text-brand-red mb-3 uppercase tracking-wider">Cons (Room For Improvement)</h4>
                <ul className="space-y-2 text-xs font-semibold text-brand-dark">
                  {vehicle.cons.map((con, i) => <li key={i} className="flex items-start gap-2">× <span>{con}</span></li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Price & Variants */}
          <div ref={variantsRef} className="space-y-6">
            <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 shadow-premium">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-extrabold text-lg text-brand-dark">Variants & Price Sheet</h3>
                  <p className="text-xs text-brand-muted">Select a variant to compute regional registration taxes and on-road prices in {city}</p>
                </div>
                <div className="flex items-center gap-1.5 bg-brand-light px-3.5 py-2 rounded-full border border-brand-border select-none">
                  <MapPin size={12} className="text-brand-red" />
                  <span className="text-[10px] font-bold text-brand-dark">{city} ON-ROAD</span>
                </div>
              </div>

              {/* Table list */}
              <div className="space-y-3">
                {vehicle.variants.map((v) => (
                  <button
                    key={v.name}
                    onClick={() => setSelectedVariant(v)}
                    className={`w-full p-4 rounded-2xl border transition-all text-left flex flex-col md:flex-row justify-between md:items-center gap-3 cursor-pointer ${
                      selectedVariant?.name === v.name
                        ? 'bg-brand-red/5 border-brand-red shadow-premium'
                        : 'bg-white border-brand-border hover:bg-brand-light'
                    }`}
                  >
                    <div>
                      <span className="font-extrabold text-xs text-brand-dark">{v.name}</span>
                      <div className="flex gap-3 text-[10px] text-brand-muted font-bold mt-1 uppercase">
                        <span>{v.fuel}</span>
                        <span>•</span>
                        <span>{v.transmission}</span>
                        <span>•</span>
                        <span>{v.mileage}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-brand-muted block font-semibold">Ex-Showroom Price</span>
                      <span className="text-sm font-extrabold text-brand-dark">₹{v.priceExShowroom.toFixed(2)} Lakh</span>
                    </div>
                  </button>
                ))}
              </div>

            </div>
          </div>

          {/* Section: Specifications Accordion */}
          <div ref={specsRef} className="space-y-6">
            <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 shadow-premium">
              <h3 className="font-extrabold text-lg text-brand-dark mb-6">Technical Specifications</h3>
              
              <div className="space-y-3">
                {/* Engine Group */}
                {vehicle.specifications.engine && (
                  <div className="border border-brand-border rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedSpecGroup(expandedSpecGroup === 'engine' ? null : 'engine')}
                      className="w-full bg-brand-light px-5 py-4 flex items-center justify-between text-xs font-extrabold text-brand-dark uppercase tracking-wider cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Settings size={14} className="text-brand-red" />
                        Engine & Transmission
                      </span>
                      {expandedSpecGroup === 'engine' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {expandedSpecGroup === 'engine' && (
                      <div className="p-5 space-y-3 bg-white text-xs text-left">
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Engine Block Type</span><span className="font-bold text-brand-dark">{vehicle.specifications.engine.type}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Displacement</span><span className="font-bold text-brand-dark">{vehicle.specifications.engine.displacement}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Max Power output</span><span className="font-bold text-brand-dark">{vehicle.specifications.engine.power}</span></div>
                        <div className="flex justify-between py-1.5"><span className="text-brand-muted font-semibold">Max Torque output</span><span className="font-bold text-brand-dark">{vehicle.specifications.engine.torque}</span></div>
                      </div>
                    )}
                  </div>
                )}

                {/* Dimensions Group */}
                {vehicle.specifications.dimensions && (
                  <div className="border border-brand-border rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedSpecGroup(expandedSpecGroup === 'dimensions' ? null : 'dimensions')}
                      className="w-full bg-brand-light px-5 py-4 flex items-center justify-between text-xs font-extrabold text-brand-dark uppercase tracking-wider cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Maximize size={14} className="text-brand-red" />
                        Exterior Dimensions & Cargo
                      </span>
                      {expandedSpecGroup === 'dimensions' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {expandedSpecGroup === 'dimensions' && (
                      <div className="p-5 space-y-3 bg-white text-xs text-left">
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Length</span><span className="font-bold text-brand-dark">{vehicle.specifications.dimensions.length}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Width</span><span className="font-bold text-brand-dark">{vehicle.specifications.dimensions.width}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Height</span><span className="font-bold text-brand-dark">{vehicle.specifications.dimensions.height}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Ground Clearance</span><span className="font-bold text-brand-dark">{vehicle.specifications.dimensions.groundClearance}</span></div>
                        <div className="flex justify-between py-1.5"><span className="text-brand-muted font-semibold">Boot Space Capacity</span><span className="font-bold text-brand-dark">{vehicle.specifications.dimensions.bootSpace}</span></div>
                      </div>
                    )}
                  </div>
                )}

                {/* Safety Group */}
                {vehicle.specifications.safety && (
                  <div className="border border-brand-border rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedSpecGroup(expandedSpecGroup === 'safety' ? null : 'safety')}
                      className="w-full bg-brand-light px-5 py-4 flex items-center justify-between text-xs font-extrabold text-brand-dark uppercase tracking-wider cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <ShieldCheck size={14} className="text-brand-red" />
                        Safety Systems & NCAP
                      </span>
                      {expandedSpecGroup === 'safety' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {expandedSpecGroup === 'safety' && (
                      <div className="p-5 space-y-3 bg-white text-xs text-left">
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">Airbag setup</span><span className="font-bold text-brand-dark">{vehicle.specifications.safety.airbags}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">ABS Anti-lock Brakes</span><span className="font-bold text-brand-dark">{vehicle.specifications.safety.abs ? 'Yes, standard' : 'No'}</span></div>
                        <div className="flex justify-between py-1.5 border-b border-brand-border"><span className="text-brand-muted font-semibold">ADAS Level 2 Active Safety</span><span className="font-bold text-brand-dark">{vehicle.specifications.safety.adas ? 'Yes' : 'No'}</span></div>
                        <div className="flex justify-between py-1.5"><span className="text-brand-muted font-semibold">Crash Test Rating</span><span className="font-bold text-emerald-600 font-extrabold">{vehicle.specifications.safety.ncapRating}</span></div>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Section: Reviews List */}
          <div ref={reviewsRef} className="space-y-6">
            <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 shadow-premium">
              <h3 className="font-extrabold text-lg text-brand-dark mb-6">User Reviews & Feedback</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-brand-light rounded-2xl flex gap-3 text-left">
                  <div className="bg-brand-red text-white w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-xs">
                    R
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-brand-dark">Rohan Sharma</span>
                      <div className="flex text-amber-400"><Star size={10} className="fill-amber-400" /><Star size={10} className="fill-amber-400" /><Star size={10} className="fill-amber-400" /><Star size={10} className="fill-amber-400" /></div>
                    </div>
                    <span className="text-[10px] text-brand-muted">August 12, 2026</span>
                    <p className="text-xs text-brand-dark mt-2 font-medium">
                      Absolutely love the highway stability of my {vehicle.model}. The cabin feels premium and layout looks modern. Highly recommended!
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Location Pricing Calculator & Sticky bottom CTAs */}
        <div className="space-y-8">
          
          {/* regional Pricing Breakdown Context Card */}
          <div className="bg-brand-dark text-white rounded-3xl p-6 shadow-premium border border-white/5 space-y-5 text-left">
            <div>
              <span className="text-[9px] bg-brand-red text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit mb-1.5">
                ON-ROAD PRICE CALCULATOR
              </span>
              <h3 className="font-extrabold text-lg">tailored for {city}</h3>
              <p className="text-[10px] text-white/50">Registration charges, state taxes & dealer fees are computed dynamically</p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between font-semibold border-b border-white/10 pb-1.5 text-white/70">
                <span>Selected Variant:</span>
                <span className="font-bold text-white max-w-[150px] truncate">{selectedVariant?.name || 'Base Model'}</span>
              </div>
              <div className="flex justify-between font-semibold border-b border-white/10 pb-1.5 text-white/70">
                <span>Ex-Showroom Price:</span>
                <span className="font-bold text-white">₹{priceBreakdown.exShowroom.toFixed(2)} Lakh</span>
              </div>
              <div className="flex justify-between font-semibold border-b border-white/10 pb-1.5 text-white/70">
                <span>Road Tax & Registration:</span>
                <span className="font-bold text-white">₹{priceBreakdown.roadTax.toFixed(2)} Lakh</span>
              </div>
              <div className="flex justify-between font-semibold border-b border-white/10 pb-1.5 text-white/70">
                <span>Insurance Premium:</span>
                <span className="font-bold text-white">₹{priceBreakdown.insurance.toFixed(2)} Lakh</span>
              </div>
              <div className="flex justify-between font-semibold border-b border-white/10 pb-1.5 text-white/70">
                <span>Dealer handling & logistics:</span>
                <span className="font-bold text-white">₹{priceBreakdown.handlingCharges.toFixed(2)} Lakh</span>
              </div>
              <div className="flex justify-between font-extrabold pt-2 text-sm">
                <span className="text-brand-red font-black">Estimated On-Road</span>
                <span className="text-white">₹{priceBreakdown.total.toFixed(2)} Lakh</span>
              </div>
            </div>

            <button
              onClick={() => onRequestEnquiry(vehicle.brand + ' ' + vehicle.model, selectedVariant?.name || 'Base Variant')}
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md block text-center"
            >
              Get Dealer Offers
            </button>
          </div>

          {/* Similar vehicles grid */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-sm text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
              <Activity size={14} className="text-brand-red" />
              Similar Vehicles
            </h4>
            <div className="space-y-4">
              {similarVehicles.map((sim) => (
                <Link
                  key={sim.id}
                  to={`/${sim.category}s/${sim.slug}`}
                  className="bg-white border border-brand-border p-3.5 rounded-2xl flex items-center gap-4 hover:border-brand-red transition-all shadow-premium"
                >
                  <img src={sim.image} alt={sim.model} className="w-16 h-11 object-cover rounded shadow" />
                  <div className="text-xs text-left">
                    <span className="font-extrabold text-brand-dark block">{sim.brand} {sim.model}</span>
                    <span className="text-brand-muted block mt-0.5">{sim.bodyType} • {sim.fuelTypes.join('/')}</span>
                    <span className="text-brand-red font-extrabold mt-1 block">₹{sim.priceMin}L onwards</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* --- STICKY FOOTER CTA BAR FOR MOBILE / DESKTOP (PRD requirement 51) --- */}
      <div className="fixed bottom-[calc(56px+env(safe-area-inset-bottom))] md:bottom-3 left-0 right-0 z-40 bg-white border-t border-brand-border md:border md:rounded-full md:max-w-2xl md:mx-auto shadow-[0_-4px_25px_0_rgba(0,0,0,0.1)] px-6 py-3 flex items-center justify-between select-none">
        <div className="text-left leading-none">
          <span className="text-[10px] text-brand-muted uppercase font-bold block">Active Variant</span>
          <span className="text-sm font-extrabold text-brand-dark mt-1 block max-w-[140px] truncate">{selectedVariant?.name || vehicle.model}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleCompareClick}
            className="border border-brand-border hover:bg-brand-light text-brand-dark text-xs font-bold px-4 py-2.5 rounded-full transition-all cursor-pointer hidden sm:block"
          >
            Compare
          </button>
          
          <button
            onClick={() => onRequestEnquiry(vehicle.brand + ' ' + vehicle.model, selectedVariant?.name || 'Base Variant')}
            className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold px-6 py-2.5 rounded-full transition-all cursor-pointer shadow-md"
          >
            Get On-Road Price
          </button>
        </div>
      </div>

    </div>
  );
};
