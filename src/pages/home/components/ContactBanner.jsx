import React from 'react';
import { PhoneCall, MapPin } from 'lucide-react';
import Button from '../../../components/Button'; // Props-based reusable button

const ContactBanner = () => {
  return (
    // LIGHT GRADIENT BACKGROUND: Professional and clean layout tint
    <section className="bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-12 px-4 md:px-8 font-sans border-t border-b border-slate-100">
      <div className="max-w-5xl mx-auto bg-white border border-slate-200/80 p-6 md:p-10 rounded-2xl shadow-xl shadow-slate-200/40 flex flex-col lg:flex-row items-center justify-between gap-8  overflow-hidden">
        
        {/* Soft Background Graphic Layer */}
        <div className=" w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

        {/* Left Area: Text & Location */}
        <div className="space-y-4 text-center lg:text-left max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            24/7 Helpline Available
          </div>
          
          {/* FIXED: Heading translated to standard clear English */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            For Any Questions Regarding De-Addiction, Call Us Now
          </h2>
          
          <p className="text-xs sm:text-sm text-slate-500 font-medium flex items-center justify-center lg:justify-start gap-1.5">
            <MapPin size={16} className="text-sky-600 flex-shrink-0" />
            <span>Shriram Chowk Kuju, Bypass Road Murpa, Ramgarh (Jharkhand)</span>
          </p>
        </div>

        {/* Right Area: Main Call Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto justify-center">
          
          {/* Primary Action Button */}
          <div className="w-full sm:w-auto text-center transform hover:scale-[1.02] transition-transform">
            <Button text="Primary Helpline" phoneNumber="9239003081" />
          </div>

          {/* Secondary Number Block */}
          <a 
            href="tel:8172032937"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm shadow-sm transition-all text-center"
          >
            <PhoneCall size={14} />
            <span>Alternate: 8172032937</span>
          </a>

        </div>

      </div>
    </section>
  );
};

export default ContactBanner;