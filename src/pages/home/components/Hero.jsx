import React from 'react';
import { Phone, ShieldCheck, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    // NORMAL LIGHT BG: bg-slate-50 (Very light gray) ya bg-white use karein clean look ke liye
    <section className=" bg-slate-200 text-slate-800 overflow-hidden py-12 md:py-20 px-4 md:px-8 border-b border-slate-100 font-sans">
      
      {/* Background Graphic Effects / Soft Professional Glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Text Grid */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          {/* Soft Light Badge */}
          <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-100 text-sky-700 text-xs font-bold px-3 py-1.5 rounded-full w-fit mx-auto lg:mx-0 shadow-sm">
            <Sparkles size={14} />
            <span>Rehabilitation & Psychiatric Care</span>
          </div>

          {/* Main Title (Dark Gray/Slate Text) */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-normal text-slate-900 leading-tight">
            Ramgarh New Turning Point <span className="text-sky-600 font-black">Foundation</span>
          </h2>

          {/* Subheading / Purpose statement */}
          <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium max-w-2xl leading-relaxed">
            A trusted and dedicated <span className="text-slate-900 font-semibold">De-Addiction & Rehabilitation Center</span> specialized for alcoholics, drug addicts, and mildly mentally sick persons <span className="text-emerald-600 font-bold">(Exclusively for Males)</span>.
          </p>

          {/* Call to Action Button */}
          <div className="pt-2">
            <a 
              href="tel:9239003081" 
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-lg shadow-md shadow-emerald-600/10 transition-all transform hover:scale-[1.02]"
            >
              <Phone size={18} />
              <span>Get Immediate Help & Consultation</span>
            </a>
          </div>
        </div>

        {/* Right Column: Quick Trust Highlights Panel (Clean Light Card) */}
        <div className="lg:col-span-5">
      <div className="lg:col-span-5 w-full flex items-center justify-center">
  <img 
    src="https://media.istockphoto.com/id/1500323275/photo/female-doctor-spreading-awareness-among-rural-women-on-womens-health-during-rural-health-care.jpg?s=612x612&w=0&k=20&c=MSKsGgZX6GBj8NAGooHnE9goRNThuHJm7fJ02oEme0A=" 
    alt="Ramgarh New Turning Point Support Illustration" 
    className="rounded-xl shadow-md border border-slate-200 object-cover w-full h-64 sm:h-72 md:h-85"
  />
</div>
        </div>

      </div>
    </section>
  );
};

export default Hero;