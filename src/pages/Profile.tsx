import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useGarage } from '../context/GarageContext';
import { vehiclesData } from '../data/vehicles';
import { Heart, User, Clock, Trash2, ShieldCheck, MapPin } from 'lucide-react';

export const Profile: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { wishlist, recentlyViewed, removeFromWishlist } = useGarage();

  // Tabs state
  const [activeTab, setActiveTab] = useState<'garage' | 'recent' | 'account'>('garage');

  // Sync tab with search param '?tab=...' if available
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'garage' || tabParam === 'recent' || tabParam === 'account') {
      setActiveTab(tabParam as any);
    }
  }, [searchParams]);

  // Load objects
  const savedVehicles = vehiclesData.filter((v) => wishlist.includes(v.id));
  const recentVehicles = vehiclesData.filter((v) => recentlyViewed.includes(v.id));

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8 select-none text-left space-y-8 animate-fade-in pb-20">
      
      {/* Title */}
      <div className="flex items-center gap-3 border-b border-brand-border pb-6">
        <div className="bg-brand-red/10 p-2.5 rounded-xl text-brand-red">
          <User size={24} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-dark uppercase tracking-tight">
            My Octane Garage
          </h1>
          <p className="text-xs text-brand-muted mt-1 font-semibold">
            Manage saved vehicle configurations, active comparison drafts, and search history
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Nav */}
        <aside className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium space-y-2.5">
          <button
            onClick={() => setActiveTab('garage')}
            className={`w-full text-left py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
              activeTab === 'garage' ? 'bg-brand-red text-white shadow-md' : 'text-brand-muted hover:bg-brand-light hover:text-brand-dark'
            }`}
          >
            <Heart size={16} className={activeTab === 'garage' ? 'fill-white' : ''} />
            <span>Saved Garage ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('recent')}
            className={`w-full text-left py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
              activeTab === 'recent' ? 'bg-brand-red text-white shadow-md' : 'text-brand-muted hover:bg-brand-light hover:text-brand-dark'
            }`}
          >
            <Clock size={16} />
            <span>Recently Viewed ({recentlyViewed.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('account')}
            className={`w-full text-left py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
              activeTab === 'account' ? 'bg-brand-red text-white shadow-md' : 'text-brand-muted hover:bg-brand-light hover:text-brand-dark'
            }`}
          >
            <User size={16} />
            <span>Account Details</span>
          </button>
        </aside>

        {/* Content area */}
        <main className="lg:col-span-3">
          
          {/* TAB 1: SAVED GARAGE */}
          {activeTab === 'garage' && (
            <div className="space-y-6">
              {savedVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {savedVehicles.map((vehicle) => (
                    <div
                      key={vehicle.id}
                      className="bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium p-4 flex gap-4 relative group"
                    >
                      {/* Image */}
                      <Link to={`/${vehicle.category}s/${vehicle.slug}`} className="w-28 h-20 md:w-36 md:h-24 overflow-hidden rounded-2xl bg-brand-light flex-shrink-0">
                        <img src={vehicle.image} alt={vehicle.model} className="w-full h-full object-cover group-hover:scale-103 transition-transform" />
                      </Link>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between py-0.5 text-left">
                        <div>
                          <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{vehicle.brand}</span>
                          <Link to={`/${vehicle.category}s/${vehicle.slug}`}>
                            <h4 className="font-extrabold text-sm md:text-base text-brand-dark hover:text-brand-red transition-colors mt-0.5">{vehicle.brand} {vehicle.model}</h4>
                          </Link>
                          <span className="text-xs font-extrabold text-brand-red mt-1 block">₹{vehicle.priceMin}L onwards</span>
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => removeFromWishlist(vehicle.id)}
                          className="text-[10px] text-brand-muted hover:text-brand-red font-bold uppercase tracking-wider flex items-center gap-1 mt-3.5 cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-premium my-10">
                  <span className="text-4xl">Garage Empty</span>
                  <h3 className="font-extrabold text-lg text-brand-dark">Garage is Empty</h3>
                  <p className="text-xs text-brand-muted leading-relaxed font-semibold">
                    You haven't saved any vehicles to your garage yet. Save vehicles by tapping the heart icon on cards.
                  </p>
                  <Link
                    to="/cars"
                    className="bg-brand-red text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors inline-block cursor-pointer"
                  >
                    Browse New Cars
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: RECENTLY VIEWED */}
          {activeTab === 'recent' && (
            <div className="space-y-6">
              {recentVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recentVehicles.map((vehicle) => (
                    <div
                      key={vehicle.id}
                      className="bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium p-4 flex gap-4 relative group"
                    >
                      <Link to={`/${vehicle.category}s/${vehicle.slug}`} className="w-28 h-20 md:w-36 md:h-24 overflow-hidden rounded-2xl bg-brand-light flex-shrink-0">
                        <img src={vehicle.image} alt={vehicle.model} className="w-full h-full object-cover group-hover:scale-103 transition-transform" />
                      </Link>

                      <div className="flex-1 flex flex-col justify-between py-0.5 text-left">
                        <div>
                          <span className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{vehicle.brand}</span>
                          <Link to={`/${vehicle.category}s/${vehicle.slug}`}>
                            <h4 className="font-extrabold text-sm md:text-base text-brand-dark hover:text-brand-red transition-colors mt-0.5">{vehicle.brand} {vehicle.model}</h4>
                          </Link>
                          <span className="text-xs font-extrabold text-brand-red mt-1 block">₹{vehicle.priceMin}L onwards</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-brand-border rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-premium my-10">
                  <span className="text-4xl">🕒</span>
                  <h3 className="font-extrabold text-lg text-brand-dark">No History</h3>
                  <p className="text-xs text-brand-muted leading-relaxed font-semibold">
                    You haven't viewed any vehicle profile pages in this session yet. Explore models and return here.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ACCOUNT DETAILS */}
          {activeTab === 'account' && (
            <div className="bg-white border border-brand-border rounded-3xl p-6 md:p-8 shadow-premium space-y-6">
              <div>
                <h3 className="font-extrabold text-base text-brand-dark">Profile Settings</h3>
                <p className="text-xs text-brand-muted mt-0.5">Manage details and communication preferences</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-semibold text-brand-dark">
                <div className="space-y-1">
                  <span className="text-brand-muted text-[10px] font-bold block uppercase tracking-wider">Account Holder</span>
                  <span className="block p-3 border border-brand-border rounded-xl bg-brand-light">Demo Premium Buyer</span>
                </div>
                <div className="space-y-1">
                  <span className="text-brand-muted text-[10px] font-bold block uppercase tracking-wider">Verified Contact</span>
                  <span className="block p-3 border border-brand-border rounded-xl bg-brand-light">+91 9988776655</span>
                </div>
                <div className="space-y-1">
                  <span className="text-brand-muted text-[10px] font-bold block uppercase tracking-wider">Primary Location Context</span>
                  <span className="block p-3 border border-brand-border rounded-xl bg-brand-light flex items-center gap-1.5">
                    <MapPin size={12} className="text-brand-red" />
                    Delhi NCR, India
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-brand-muted text-[10px] font-bold block uppercase tracking-wider">Status Badge</span>
                  <span className="block p-3 border border-brand-border rounded-xl bg-brand-light flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    Verified Buyer Profile
                  </span>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
};
