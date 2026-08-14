import React, { useState } from 'react';
import { X, CheckCircle2, Send, PhoneCall, MessageSquare } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'enquiry';
  extraData?: {
    vehicleName?: string;
    variantName?: string;
  };
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, type, extraData }) => {
  if (!isOpen) return null;

  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Delhi',
    contactMethod: 'Phone Call'
  });

  // Login specific states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      // Simulate API submit
      setIsSuccess(true);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      // Simulate login
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4 select-none animate-fade-in animate-duration-200">
      
      <div className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-md shadow-premium border-t md:border border-brand-border overflow-hidden relative transition-all duration-300 pb-[calc(12px+env(safe-area-inset-bottom))]">
        
        {/* Drag handle for mobile bottom sheet */}
        <div className="w-12 h-1 bg-brand-border rounded-full mx-auto my-3 md:hidden"></div>

        {/* Close Button */}
        <button 
          onClick={() => {
            onClose();
            setIsSuccess(false);
          }}
          className="absolute top-4 right-4 text-brand-muted hover:text-brand-red p-1 cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* --- LOGIN MODAL VIEW --- */}
        {type === 'login' && (
          <div className="p-8">
            {!isSuccess ? (
              <>
                <h3 className="text-xl font-extrabold text-brand-dark tracking-tight mb-2">
                  Welcome to Octane
                </h3>
                <p className="text-xs text-brand-muted mb-6">
                  Login to unlock saved cars, customized EMI, and dealer offers.
                </p>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full h-11 px-4 border border-brand-border rounded-xl text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full h-11 px-4 border border-brand-border rounded-xl text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-11 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold transition-all uppercase tracking-wider mt-2 cursor-pointer"
                  >
                    Continue with Email
                  </button>
                </form>

                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-brand-border"></div></div>
                  <span className="relative bg-white px-3 text-[10px] uppercase font-bold text-brand-muted tracking-widest">
                    OR
                  </span>
                </div>

                <div className="space-y-2.5">
                  <button 
                    onClick={() => {
                      setIsSuccess(true);
                      setTimeout(() => { onClose(); setIsSuccess(false); }, 1500);
                    }}
                    className="w-full h-11 border border-brand-border rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-brand-dark hover:bg-brand-light transition-all cursor-pointer"
                  >
                    <img src="https://lh3.googleusercontent.com/COxitqgJr1sIC594v5Wq5FJ51HbsMwcb4Gza_o17q7I6COMrJaFlgtdWEM5Pba3HJTP1" alt="Google" className="w-4 h-4 object-contain" />
                    <span>Continue with Google</span>
                  </button>

                  <button 
                    onClick={() => {
                      setIsSuccess(true);
                      setTimeout(() => { onClose(); setIsSuccess(false); }, 1500);
                    }}
                    className="w-full h-11 border border-brand-border rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-brand-dark hover:bg-brand-light transition-all cursor-pointer"
                  >
                    <span>Continue with Phone OTP</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <CheckCircle2 size={56} className="text-emerald-500 mx-auto mb-4" />
                <h4 className="font-extrabold text-lg text-brand-dark">Successful Login</h4>
                <p className="text-xs text-brand-muted mt-1">Successfully synced with your profile garage.</p>
              </div>
            )}
          </div>
        )}

        {/* --- ENQUIRY / LEAD GENERATION MODAL VIEW --- */}
        {type === 'enquiry' && (
          <div className="p-8">
            {!isSuccess ? (
              <>
                <h3 className="text-xl font-extrabold text-brand-dark tracking-tight mb-1">
                  Get Best Offers
                </h3>
                <p className="text-xs text-brand-muted mb-6 leading-relaxed">
                  Enquire for <span className="text-brand-red font-bold">{extraData?.vehicleName || 'this vehicle'}</span> {extraData?.variantName && `(${extraData.variantName})`}. Get direct ex-showroom discount offers in your city.
                </p>

                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full h-11 px-4 border border-brand-border rounded-xl text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
                      className="w-full h-11 px-4 border border-brand-border rounded-xl text-xs focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                        City
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                        className="w-full h-11 px-3 border border-brand-border bg-white rounded-xl text-xs focus:outline-none focus:border-brand-red"
                      >
                        <option value="Delhi">Delhi NCR</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Jaipur">Jaipur</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Ahmedabad">Ahmedabad</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                        Contact Via
                      </label>
                      <select
                        value={formData.contactMethod}
                        onChange={(e) => setFormData({...formData, contactMethod: e.target.value})}
                        className="w-full h-11 px-3 border border-brand-border bg-white rounded-xl text-xs focus:outline-none focus:border-brand-red"
                      >
                        <option value="Phone Call">Phone Call</option>
                        <option value="WhatsApp">WhatsApp</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-11 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold transition-all uppercase tracking-wider mt-2 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={14} />
                    <span>Request Callback</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <CheckCircle2 size={56} className="text-emerald-500 mx-auto mb-4" />
                <h4 className="font-extrabold text-lg text-brand-dark">Request Submitted!</h4>
                <p className="text-xs text-brand-muted mt-2 px-4 leading-relaxed">
                  Thank you, <span className="font-semibold text-brand-dark">{formData.name}</span>. An executive from our partner dealer in <span className="font-semibold text-brand-dark">{formData.city}</span> will contact you on <span className="font-semibold text-brand-dark">{formData.phone}</span> via <span className="font-semibold text-brand-dark">{formData.contactMethod}</span> within 2 hours.
                </p>

                <div className="mt-8 bg-brand-light p-4 rounded-2xl flex items-center gap-3 justify-center text-xs font-bold text-brand-muted">
                  {formData.contactMethod === 'Phone Call' ? <PhoneCall size={16} /> : <MessageSquare size={16} />}
                  <span>Verification code sent via SMS</span>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
