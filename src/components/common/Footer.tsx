import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

export const Footer: React.FC = () => {
  // Mobile accordion state (PRD 38)
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = [
    {
      id: 'cars',
      title: 'New Cars',
      links: [
        { label: 'Explore Cars', path: '/cars' },
        { label: 'Upcoming Cars', path: '/cars?upcoming=true' },
        { label: 'Compare Cars', path: '/compare' },
        { label: 'Car Reviews', path: '/news?category=Reviews' }
      ]
    },
    {
      id: 'bikes',
      title: 'New Bikes',
      links: [
        { label: 'Explore Bikes', path: '/bikes' },
        { label: 'Upcoming Bikes', path: '/bikes?upcoming=true' },
        { label: 'Compare Bikes', path: '/compare' },
        { label: 'Bike Reviews', path: '/news?category=Reviews' }
      ]
    },
    {
      id: 'used',
      title: 'Used Vehicles',
      links: [
        { label: 'Buy Used Cars', path: '/used-cars' },
        { label: 'Sell Your Car', path: '/used-cars' },
        { label: 'Certified Cars', path: '/used-cars?certified=true' }
      ]
    },
    {
      id: 'content',
      title: 'Content & Media',
      links: [
        { label: 'Latest News', path: '/news' },
        { label: 'Launches', path: '/news?category=Launches' },
        { label: 'Video Reviews', path: '/news' }
      ]
    },
    {
      id: 'company',
      title: 'Company',
      links: [
        { label: 'About Us', path: '#' },
        { label: 'Careers', path: '#' },
        { label: 'Advertise with Us', path: '#' },
        { label: 'Terms & Conditions', path: '#' },
        { label: 'Privacy Policy', path: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-brand-dark text-white pt-12 pb-24 md:pb-12 mt-auto border-t border-white/10 select-none">
      <div className="max-w-[1300px] mx-auto px-4">
        
        {/* --- DESKTOP CATEGORIES GRID (Hidden on Mobile) --- */}
        <div className="hidden md:grid grid-cols-5 gap-8 mb-12 text-left">
          {sections.map((sec) => (
            <div key={sec.id}>
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-red mb-4">
                {sec.title}
              </h4>
              <ul className="space-y-2.5 text-xs text-white/70 font-semibold">
                {sec.links.map((link, idx) => (
                  <li key={idx}>
                    <Link to={link.path} className="hover:text-white transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* --- MOBILE ACCORDIONS LIST (Hidden on Desktop, PRD 38) --- */}
        <div className="block md:hidden border-b border-white/10 mb-8 divide-y divide-white/5 text-left">
          {sections.map((sec) => (
            <div key={sec.id} className="py-2.5">
              <button
                onClick={() => toggleSection(sec.id)}
                className="w-full flex items-center justify-between py-2 text-xs font-extrabold uppercase tracking-wider text-white focus:outline-none"
              >
                <span>{sec.title}</span>
                {openSection === sec.id ? <ChevronUp size={16} className="text-brand-red" /> : <ChevronDown size={16} className="text-white/60" />}
              </button>
              
              {openSection === sec.id && (
                <ul className="space-y-3.5 pl-3 pt-2.5 pb-4 text-xs text-white/75 font-semibold animate-fade-in">
                  {sec.links.map((link, idx) => (
                    <li key={idx}>
                      <Link to={link.path} className="block py-1 hover:text-white transition-colors">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Contact and Newsletter Footer Block */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 text-xs text-white/70">
          <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-4 md:gap-6 font-bold text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Phone size={14} className="text-brand-red flex-shrink-0" />
              <span>1800-OCTANE-AUTO</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Mail size={14} className="text-brand-red flex-shrink-0" />
              <span>support@ag-octane.com</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <MapPin size={14} className="text-brand-red flex-shrink-0" />
              <span>Gurugram, Haryana, India</span>
            </div>
          </div>

          {/* Newsletter Input Box */}
          <div className="w-full md:w-auto">
            <form onSubmit={(e) => e.preventDefault()} className="flex justify-center">
              <input
                type="email"
                placeholder="Subscribe to newsletter"
                className="bg-white/10 text-white border border-white/10 rounded-l-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-red w-full max-w-[240px] md:w-56"
              />
              <button 
                type="submit" 
                className="bg-brand-red hover:bg-brand-red-hover text-white font-bold px-4 py-2.5 rounded-r-xl uppercase transition-colors cursor-pointer text-xs"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <hr className="border-white/10 mb-8" />

        {/* Bottom Social Media Icons & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <p className="text-[11px] text-white/50 font-semibold leading-relaxed max-w-xl">
            &copy; 2026 AG OCTANE India. Built for premium automotive research. Inspired by Indian discovery portals. All images are mockups.
          </p>

          <div className="flex items-center gap-5 text-white/75">
            {/* Facebook */}
            <a href="#" className="hover:text-brand-red transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h3V1H13c-2.8 0-5 2.2-5 5v2z"/>
              </svg>
            </a>
            {/* Twitter/X */}
            <a href="#" className="hover:text-brand-red transition-colors" aria-label="Twitter/X">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.2 2.4h3.3L14.3 11l8.5 11.3H16.2L11 15.6l-5.9 6.7H1.8l7.6-8.7L1.2 2.4h6.8l4.7 6.2 5.5-6.2zm-1.2 17.5h1.8L7.1 4.2H5.2L17 19.9z"/>
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="hover:text-brand-red transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.1c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.5.6.2 1 .5 1.4 1 .5.4.7.8 1 1.4.2.4.3 1 .5 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.5 2.2-.2.6-.5 1-1 1.4-.4.5-.8.7-1.4 1-.4.2-1 .3-2.2.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.5-.6-.2-1-.5-1.4-1-.5-.4-.7-.8-1-1.4-.2-.4-.3-1-.5-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.5-2.2.2-.6.5-1 1-1.4.4-.5.8-.7 1.4-1 .4-.2 1-.3 2.2-.5 1.3-.1 1.7-.1 4.9-.1zM12 0C8.7 0 8.3 0 7 0 5.8.1 4.9.3 4.2.6a5.8 5.8 0 0 0-2.1 1.4A5.8 5.8 0 0 0 .7 4.2c-.3.7-.5 1.6-.6 2.8C0 8.3 0 8.7 0 12s0 3.7.1 5c.1 1.2.3 2.1.6 2.8a5.8 5.8 0 0 0 1.4 2.1 5.8 5.8 0 0 0 2.1 1.4c.7.3 1.6.5 2.8.6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.2-.1 2.1-.3 2.8-.6a5.8 5.8 0 0 0 2.1-1.4 5.8 5.8 0 0 0 1.4-2.1c.3-.7.5-1.6.6-2.8.1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.2-.3-2.1-.6-2.8a5.8 5.8 0 0 0-1.4-2.1 5.8 5.8 0 0 0-2.1-1.4c-.7-.3-1.6-.5-2.8-.6-1.3-.1-1.7-.1-5-.1z"/>
                <path d="M12 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.3a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
                <circle cx="18.4" cy="5.6" r="1.4"/>
              </svg>
            </a>
            {/* Youtube */}
            <a href="#" className="hover:text-brand-red transition-colors" aria-label="YouTube">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.5 6.2c-.3-1.2-1.2-2.1-2.4-2.4C19 3.3 12 3.3 12 3.3s-7 0-9.1.5C1.7 4.1.8 5 .5 6.2 0 8.3 0 12.6 0 12.6s0 4.3.5 6.4c.3 1.2 1.2 2.1 2.4 2.4 2.1.5 9.1.5 9.1.5s7 0 9.1-.5c1.2-.3 2.1-1.2 2.4-2.4.5-2.1.5-6.4.5-6.4s0-4.3-.5-6.4zM9.5 16.2V9l6.2 3.6-6.2 3.6z"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
