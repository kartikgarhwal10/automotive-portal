import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { vehiclesData } from '../data/vehicles';
import { newsData } from '../data/news';
import { usedCarsData } from '../data/usedCars';
import { DiscoveryTabs } from '../components/discovery/DiscoveryTabs';
import { VehicleCard } from '../components/discovery/VehicleCard';
import { CompareWidget } from '../components/comparison/CompareWidget';
import { EMICalculator } from '../components/finance/EMICalculator';
import { NewsCard } from '../components/content/NewsCard';
import { VideoGallery } from '../components/content/VideoGallery';
import { 
  ChevronRight, 
  Award, 
  Zap,
  Star
} from 'lucide-react';

interface HomeProps {
  onRequestEnquiry: (vehicleName: string, variantName?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onRequestEnquiry }) => {
  const navigate = useNavigate();

  // Carousel refs or indices (for scroll emulation)
  const popularCars = vehiclesData.filter(v => v.category === 'car' && v.isPopular && !v.isUpcoming);
  const popularBikes = vehiclesData.filter(v => v.category === 'bike' && v.isPopular && !v.isUpcoming);
  const upcomingVehicles = vehiclesData.filter(v => v.isUpcoming);
  const electricVehicles = vehiclesData.filter(v => v.isElectric && !v.isUpcoming);

  // Search input for hero module
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/cars?search=${encodeURIComponent(heroSearch)}`);
    }
  };

  const handleQuickSearch = (term: string) => {
    if (term === 'Electric Cars') navigate('/cars?fuel=Electric');
    else if (term === 'SUV') navigate('/cars?bodyType=SUV');
    else if (term === 'Under ₹10 Lakh') navigate('/cars?maxPrice=10');
    else if (term === 'Automatic Cars') navigate('/cars?transmission=Automatic');
    else if (term === 'Upcoming Cars') navigate('/cars?upcoming=true');
    else navigate(`/cars?search=${encodeURIComponent(term)}`);
  };

  const budgetTiles = [
    { label: 'Under ₹5 Lakh', link: '/cars?maxPrice=5' },
    { label: '₹5–10 Lakh', link: '/cars?minPrice=5&maxPrice=10' },
    { label: '₹10–15 Lakh', link: '/cars?minPrice=10&maxPrice=15' },
    { label: '₹15–25 Lakh', link: '/cars?minPrice=15&maxPrice=25' },
    { label: '₹25–50 Lakh', link: '/cars?minPrice=25&maxPrice=50' },
    { label: '₹50 Lakh+', link: '/cars?minPrice=50' }
  ];

  const bodyTypes = [
    { name: 'SUV', count: '620+ models', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=150&q=80', path: '/cars?bodyType=SUV' },
    { name: 'Hatchback', count: '180+ models', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=150&q=80', path: '/cars?bodyType=Hatchback' },
    { name: 'Sedan', count: '240+ models', img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=150&q=80', path: '/cars?bodyType=Sedan' },
    { name: 'Coupe', count: '45+ models', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=150&q=80', path: '/cars?bodyType=Coupe' }
  ];

  return (
    <div className="space-y-16 pb-20 select-none">
      
      {/* 1. HERO SEARCH MODULE WITH PREMIUM BACKGROUND */}
      <section className="relative h-[360px] md:h-[560px] bg-brand-dark flex items-center justify-center text-center overflow-hidden">
        {/* Ambient Dark Automotive Graphic Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent"></div>

        <div className="relative z-10 w-full max-w-3xl px-4 flex flex-col items-center">
          <span className="text-[10px] md:text-xs bg-brand-red text-white px-3 py-1 rounded-full font-extrabold uppercase tracking-widest mb-4">
            India's Premium Automotive Gateway
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight leading-tight md:leading-none mb-3">
            DISCOVER YOUR NEXT VEHICLE
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-white/70 max-w-lg mb-8 font-medium">
            Explore ex-showroom variant prices, compare expert specs, calculate auto loan EMI, and unlock verified dealer offers.
          </p>

          {/* Large Hero Search Input */}
          <form onSubmit={handleHeroSearchSubmit} className="w-full max-w-xl relative flex items-center mb-4">
            <input
              type="text"
              placeholder="Search e.g. Tata Nexon, Creta, Hybrid, Electric..."
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              className="w-full h-12 md:h-14 pl-12 pr-24 md:pr-28 rounded-2xl bg-white text-brand-dark focus:outline-none focus:ring-4 focus:ring-brand-red/20 shadow-xl text-xs sm:text-sm font-semibold"
            />
            <SearchIcon className="absolute left-4 text-brand-muted" />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 h-9 md:h-11 px-4 md:px-5 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Quick searches shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl text-[10px] sm:text-[11px] text-white/60 font-semibold">
            <span className="text-white/40">Quick Searches:</span>
            {['SUV', 'Electric Cars', 'Under ₹10 Lakh', 'Automatic Cars', 'Upcoming Cars'].map((term) => (
              <button
                key={term}
                onClick={() => handleQuickSearch(term)}
                className="bg-white/10 hover:bg-white/20 text-white hover:text-white px-2.5 py-1 rounded-full transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC VEHICLE DISCOVERY TABS (Brand, Budget, Body, Fuel selectors) */}
      <section className="-mt-16 relative z-20 px-4">
        <DiscoveryTabs />
      </section>

      {/* 3. POPULAR CARS CAROUSEL */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
              Popular New Cars
            </h2>
            <p className="text-xs text-brand-muted mt-1 font-semibold">Explore compact SUVs, coupés, and hatchbacks trending right now</p>
          </div>
          <Link to="/cars" className="text-xs font-extrabold text-brand-red hover:text-brand-red-hover flex items-center gap-1">
            <span>View All</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Scrollable snap carousel on mobile, standard grid on desktop */}
        <div className="mobile-snap-carousel no-scrollbar">
          {popularCars.map((vehicle) => (
            <div key={vehicle.id} className="mobile-snap-carousel-item">
              <VehicleCard vehicle={vehicle} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. POPULAR BIKES CAROUSEL */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
              Popular New Bikes
            </h2>
            <p className="text-xs text-brand-muted mt-1 font-semibold">Trending cruisers, performance roadsters, and electric scooters</p>
          </div>
          <Link to="/bikes" className="text-xs font-extrabold text-brand-red hover:text-brand-red-hover flex items-center gap-1">
            <span>View All</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Scrollable snap carousel on mobile, standard grid on desktop */}
        <div className="mobile-snap-carousel no-scrollbar">
          {popularBikes.map((vehicle) => (
            <div key={vehicle.id} className="mobile-snap-carousel-item">
              <VehicleCard vehicle={vehicle} />
            </div>
          ))}
        </div>
      </section>

      {/* 5. FIND VEHICLES BY BUDGET TILES */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
            <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
            Find Vehicles by Budget
          </h2>
          <p className="text-xs text-brand-muted mt-1 font-semibold">Locate vehicles grouped by ex-showroom entry cost ranges</p>
        </div>

        {/* Scrollable budget tiles on mobile */}
        <div className="mobile-snap-carousel no-scrollbar">
          {budgetTiles.map((tile, idx) => (
            <div key={idx} className="mobile-snap-carousel-item !w-[160px] lg:!w-auto">
              <Link
                to={tile.link}
                className="bg-white border border-brand-border rounded-2xl p-5 hover:border-brand-red hover:shadow-premium hover:-translate-y-0.5 transition-all text-center flex flex-col items-center justify-center h-28 group w-full"
              >
                <span className="text-xs font-black text-brand-dark group-hover:text-brand-red transition-colors">
                  {tile.label}
                </span>
                <span className="text-[10px] text-brand-muted font-bold mt-1.5 flex items-center gap-0.5">
                  Explore Models <ChevronRight size={10} />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. BODY TYPE DISCOVERY GRID */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
            <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
            Browse by Body Silhouette
          </h2>
          <p className="text-xs text-brand-muted mt-1 font-semibold">Filter cars and bikes using visual category styles</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {bodyTypes.map((type, idx) => (
            <Link
              key={idx}
              to={type.path}
              className="bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all group text-center"
            >
              <div className="aspect-[16/10] overflow-hidden bg-brand-light">
                <img src={type.img} alt={type.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="p-4">
                <h4 className="font-extrabold text-sm text-brand-dark group-hover:text-brand-red transition-colors">
                  {type.name}s
                </h4>
                <span className="text-[10px] text-brand-muted font-semibold mt-0.5 block">{type.count}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. UPCOMING VEHICLES LAUNCH PREVIEWS */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
              Upcoming Launches (2026/27)
            </h2>
            <p className="text-xs text-brand-muted mt-1 font-semibold">Keep tabs on upcoming models, countdown launches, and expected pricing</p>
          </div>
          <Link to="/cars?upcoming=true" className="text-xs font-extrabold text-brand-red hover:text-brand-red-hover flex items-center gap-1">
            <span>View All Upcoming</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Scrollable upcoming vehicles carousel on mobile */}
        <div className="mobile-snap-carousel no-scrollbar">
          {upcomingVehicles.map((vehicle) => (
            <div key={vehicle.id} className="mobile-snap-carousel-item">
              <div className="bg-white border border-brand-border rounded-3xl p-5 hover:shadow-premium-hover transition-all flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="bg-brand-red text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded">
                      COMING SOON
                    </span>
                    <span className="text-[10px] text-brand-muted font-bold">
                      Launch: {vehicle.launchDate}
                    </span>
                  </div>

                  <div className="aspect-[16/10] bg-brand-light rounded-xl overflow-hidden mb-4">
                    <img src={vehicle.image} alt={vehicle.model} className="w-full h-full object-cover" />
                  </div>

                  <h4 className="font-extrabold text-base text-brand-dark">{vehicle.brand} {vehicle.model}</h4>
                  <p className="text-xs text-brand-muted mt-1 font-medium leading-relaxed">{vehicle.shortDescription}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-brand-border flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-brand-muted font-bold uppercase block leading-none">Expected Price</span>
                    <span className="text-sm font-extrabold text-brand-red mt-1 block">
                      ₹{vehicle.priceMin} - ₹{vehicle.priceMax} Lakh
                    </span>
                  </div>
                  
                  <Link
                    to={`/${vehicle.category}s/${vehicle.slug}`}
                    className="bg-brand-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-brand-red transition-colors"
                  >
                    Explore Specs
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. THE FUTURE IS ELECTRIC (Premium Dark Section) */}
      <section className="bg-brand-dark text-white py-16 px-4 relative overflow-hidden select-none border-y border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-10"></div>
        
        <div className="max-w-[1300px] mx-auto relative z-10 text-left">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10">
            <div>
              <span className="text-[10px] bg-emerald-500 text-white px-2.5 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit mb-2">
                Green Tech Revolution
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase flex items-center gap-2">
                The Future is Electric
              </h2>
              <p className="text-xs text-white/50 mt-1 font-semibold">Explore instant acceleration, high ranges, and quiet green drives</p>
            </div>
            
            <Link
              to="/cars?fuel=Electric"
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-6 py-3 rounded-full transition-colors flex items-center gap-2 w-fit cursor-pointer shadow-lg"
            >
              <Zap size={14} className="fill-white" />
              <span>Explore Electric Vehicles</span>
            </Link>
          </div>

          {/* Scrollable EV vehicles list on mobile */}
          <div className="mobile-snap-carousel no-scrollbar">
            {electricVehicles.slice(0, 3).map((vehicle) => (
              <div key={vehicle.id} className="mobile-snap-carousel-item">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:bg-white/10 transition-all text-white flex flex-col justify-between h-full">
                  <div>
                    <div className="aspect-[16/10] bg-black/40 rounded-xl overflow-hidden mb-4">
                      <img src={vehicle.image} alt={vehicle.model} className="w-full h-full object-cover opacity-90" />
                    </div>
                    <h4 className="font-extrabold text-base">{vehicle.brand} {vehicle.model}</h4>
                    <p className="text-xs text-white/60 mt-1 line-clamp-2">{vehicle.shortDescription}</p>

                    <div className="grid grid-cols-2 gap-3 mt-4 text-xs font-semibold text-white/80">
                      <div className="bg-white/5 p-2 rounded-lg">
                        <span className="text-[9px] text-white/40 font-bold block mb-0.5 uppercase">Certified Range</span>
                        <span className="text-emerald-400 font-extrabold">{vehicle.mileageRange.split(' ')[0]} km</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded-lg">
                        <span className="text-[9px] text-white/40 font-bold block mb-0.5 uppercase">Engine/Power</span>
                        <span className="text-emerald-400 font-extrabold">{vehicle.specifications.engine?.power || '150 bhp'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-white">
                      ₹{vehicle.priceMin}L onwards
                    </span>
                    
                    <Link
                      to={`/${vehicle.category}s/${vehicle.slug}`}
                      className="text-xs font-bold text-emerald-400 hover:text-white transition-colors"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. EXPERT REVIEWS */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
              Expert Editorial Reviews
            </h2>
            <p className="text-xs text-brand-muted mt-1 font-semibold">Detailed road tests and ratings scored by our veteran editors</p>
          </div>
          <Link to="/news?category=Reviews" className="text-xs font-extrabold text-brand-red hover:text-brand-red-hover flex items-center gap-1">
            <span>Read All Reviews</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Main Featured Editorial Card (Left, takes 2 cols) */}
          <div className="lg:col-span-2 bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium flex flex-col justify-between group">
            <div>
              <div className="aspect-[16/8] overflow-hidden bg-brand-light relative">
                <img
                  src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80"
                  alt="Creta Review"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-brand-dark text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded">
                  FEATURED TEST DRIVE
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-brand-red font-bold text-xs mb-2">
                  <Award size={14} />
                  <span>Hyundai Creta 2026 Road Test Review</span>
                </div>
                <h3 className="font-extrabold text-lg md:text-xl text-brand-dark leading-snug group-hover:text-brand-red transition-colors">
                  2026 Hyundai Creta CVT Review: Why It Continues To Dominate The Compact SUV Sales Charts
                </h3>
                <p className="text-xs text-brand-muted mt-2 font-medium leading-relaxed">
                  We test drive the diesel automatic and petrol CVT variants over 1,000 kilometers in urban gridlock and highways to analyze if the Creta is worth the premium pricing.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 mt-auto flex items-center justify-between border-t border-brand-border">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 bg-brand-red text-white text-xs font-extrabold px-2 py-0.5 rounded">
                  <span>4.5</span>
                  <Star size={10} className="fill-white text-white" />
                </div>
                <span className="text-[10px] text-brand-muted font-bold">Tested by cyrus dhabhar</span>
              </div>
              <Link
                to="/news/2026-hyundai-creta-review"
                className="text-xs font-bold text-brand-red hover:underline"
              >
                Read Review →
              </Link>
            </div>
          </div>

          {/* Right side: 2 smaller editorial cards */}
          <div className="flex flex-col gap-6">
            {newsData.filter(n => n.category === 'Reviews' && n.id !== 'news-3').map((item) => (
              <div 
                key={item.id}
                className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium flex flex-col justify-between flex-1 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] text-brand-red font-extrabold uppercase tracking-wider">{item.category}</span>
                    <div className="flex items-center gap-0.5 text-xs text-amber-500 font-extrabold">
                      <Star size={12} className="fill-amber-500 text-amber-500" />
                      <span>{item.rating}</span>
                    </div>
                  </div>
                  <h4 className="font-extrabold text-sm text-brand-dark group-hover:text-brand-red transition-colors line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-brand-muted mt-1.5 line-clamp-2">{item.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-border flex justify-between items-center">
                  <span className="text-[10px] text-brand-muted font-bold">By {item.author}</span>
                  <Link to={`/news/${item.slug}`} className="text-[11px] font-bold text-brand-red hover:underline">
                    Read →
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. VEHICLE COMPARISON WIDGET SECTION */}
      <section className="max-w-[1300px] mx-auto px-4">
        <CompareWidget />
      </section>

      {/* 11. FINANCE EMI CALCULATOR SECTION */}
      <section className="max-w-[1300px] mx-auto px-4">
        <EMICalculator onGetOffersClick={() => onRequestEnquiry('Auto Loan Financing', 'EMI Calculator Inquiry')} />
      </section>

      {/* 12. USED CARS MARKETPLACE BLOCK */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-white border border-brand-border rounded-3xl p-8 shadow-premium">
          <div className="space-y-4 max-w-xl">
            <span className="text-[10px] bg-brand-dark text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit">
              Used Car Commerce
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-brand-dark tracking-tight uppercase leading-none">
              Find Your Perfect Certified Used Car
            </h2>
            <p className="text-xs md:text-sm text-brand-muted leading-relaxed font-semibold">
              Browse thoroughly inspected used cars with verification badges (certified, warranty, accident-free) from verified dealers in your city.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-extrabold text-brand-dark pt-2">
              <div className="flex items-center gap-1 bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-border">
                <span>✓ Inspected</span>
              </div>
              <div className="flex items-center gap-1 bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-border">
                <span>✓ Dealer Warranty</span>
              </div>
              <div className="flex items-center gap-1 bg-brand-light px-3.5 py-1.5 rounded-full border border-brand-border">
                <span>✓ No Accident</span>
              </div>
            </div>
            
            <div className="pt-4 flex gap-3">
              <Link 
                to="/used-cars"
                className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
              >
                Search Inventory
              </Link>
              <Link
                to="/used-cars"
                className="bg-brand-dark hover:bg-brand-red text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
              >
                Sell Your Car
              </Link>
            </div>
          </div>

          {/* Quick Display of a Certified Used Car card */}
          <div className="w-full max-w-sm bg-brand-light border border-brand-border rounded-2xl overflow-hidden p-4 space-y-3">
            <div className="aspect-[16/10] bg-white rounded-xl overflow-hidden">
              <img src={usedCarsData[0].image} alt="Creta Used" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] bg-emerald-500 text-white font-extrabold px-2 py-0.5 rounded">CERTIFIED</span>
              <span className="text-xs font-extrabold text-brand-dark">{usedCarsData[0].city}</span>
            </div>
            <h4 className="font-extrabold text-sm text-brand-dark leading-none">
              {usedCarsData[0].year} {usedCarsData[0].brand} {usedCarsData[0].model} {usedCarsData[0].variant.split(' ')[0]}
            </h4>
            <div className="flex justify-between items-center text-xs font-semibold text-brand-muted">
              <span>{usedCarsData[0].kmDriven.toLocaleString()} km • Petrol</span>
              <span className="text-brand-red font-black text-sm">₹{usedCarsData[0].price} Lakh</span>
            </div>
          </div>
        </div>
      </section>

      {/* 13. AUTOMOTIVE NEWS */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-brand-red inline-block"></span>
              Automotive News & Launches
            </h2>
            <p className="text-xs text-brand-muted mt-1 font-semibold">Stay updated with structural developments, business insights, and motorsports</p>
          </div>
          <Link to="/news" className="text-xs font-extrabold text-brand-red hover:text-brand-red-hover flex items-center gap-1">
            <span>Read All News</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {newsData.filter(n => n.category !== 'Reviews').slice(0, 4).map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* 14. VIDEOS SECTION */}
      <section className="max-w-[1300px] mx-auto px-4">
        <VideoGallery />
      </section>

      {/* 15. BUYING GUIDES & NEWSLETTER / FOOTER BANNER */}
      <section className="max-w-[1300px] mx-auto px-4 text-left">
        <div className="bg-brand-red text-white rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden select-none">
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-2.5 max-w-xl">
            <span className="text-[9px] bg-white text-brand-red font-extrabold px-2 py-0.5 rounded uppercase tracking-wider block w-fit">
              Buying Guides
            </span>
            <h3 className="font-extrabold text-xl md:text-2xl tracking-tight leading-none">
              Confused About Your Vehicle Purchase?
            </h3>
            <p className="text-xs text-white/80 leading-relaxed font-semibold">
              Download our exhaustive October 2026 Buying Guide detailing Hybrid vs EV comparisons, road tax breakdowns, and finance checklists.
            </p>
          </div>

          <button 
            onClick={() => onRequestEnquiry('Automotive Buyer Guide', 'Newsletter Subscription')}
            className="flex-shrink-0 bg-brand-dark hover:bg-white hover:text-brand-red text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md"
          >
            Download Guide PDF
          </button>
        </div>
      </section>

    </div>
  );
};

// Help icons
const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
