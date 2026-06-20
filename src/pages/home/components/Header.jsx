import React from 'react';
import { MapPin, Phone, HeartPulse, Clock } from 'lucide-react';

function Header() {
  return (
    // Normal Light Background (bg-white) aur Dark Text (text-slate-600) ke sath clean border
    <header className="bg-white text-slate-600 text-xs py-2 px-4 md:px-8 border-b border-slate-200 font-sans hidden sm:block">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        
        {/* Left Side: Tagline with a soft energetic green color */}
        <div className="flex items-center gap-2 text-emerald-600 font-semibold">
          <HeartPulse size={14} className="animate-pulse" />
          <span>Quit Addiction | Connect New Life | Step Towards Healthy Future</span>
        </div>

        {/* Right Side: Contact & Address Info */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-slate-500 font-medium">
          
          {/* Timing/Availability */}
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-sky-500" />
            <span>24/7 Available</span>
          </div>

          {/* Location/Address */}
          <div className="flex items-center gap-1.5 max-w-xs md:max-w-none truncate">
            <MapPin size={13} className="text-sky-500" />
            <span className="hover:text-sky-600 transition-colors">
              Sri Ram Chowk, Kuju, Ramgarh
            </span>
          </div>

          {/* Contact Numbers with prominent deep color */}
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <Phone size={13} className="text-emerald-500" />
            <a href="tel:9239003081" className="hover:text-sky-600 transition-colors">
              9239003081
            </a>
            <span className="text-slate-300 font-normal">|</span>
            <a href="tel:8172032937" className="hover:text-sky-600 transition-colors">
              8172032937
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;