import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-[1300px] mx-auto px-4 py-20 md:py-28 select-none flex items-center justify-center text-center animate-fade-in">
      <div className="bg-white border border-brand-border rounded-3xl p-8 md:p-12 shadow-premium max-w-md space-y-6">
        
        {/* Visual indicator */}
        <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto">
          <AlertTriangle size={32} />
        </div>

        <div className="space-y-2 text-left text-center">
          <span className="text-brand-red text-xs font-extrabold uppercase tracking-widest block">
            Error 404
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-brand-dark tracking-tight uppercase leading-none">
            Road Block Ahead!
          </h1>
          <p className="text-xs md:text-sm text-brand-muted leading-relaxed font-semibold">
            Looks like this road doesn't exist. The URL link is broken or the vehicle profile has been decommissioned.
          </p>
        </div>

        <hr className="border-brand-border" />

        {/* Navigation shortcuts */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            to="/"
            className="flex-1 h-11 bg-brand-dark hover:bg-brand-red text-white text-xs font-bold uppercase rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow"
          >
            <Home size={14} />
            <span>Go Home</span>
          </Link>

          <Link
            to="/cars"
            className="flex-1 h-11 border border-brand-border hover:bg-brand-light text-brand-dark text-xs font-bold uppercase rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <Compass size={14} />
            <span>Explore Cars</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
