import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    // NORMAL CLEAN LIGHT BG: Soft slate-900 border with a clean white/slate footer matrix
    <footer className="bg-slate-900 text-slate-300 font-sans border-t border-slate-800 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        {/* Column 1: Brand & Identity */}
        <div className="space-y-4">
          <h3 className="text-white text-base font-bold uppercase tracking-wider flex items-center gap-2">
            Ramgarh New Turning Point
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
            A premier premier rehabilitation and de-addiction platform dedicated to providing medical detoxification and psychiatric transformation for male patients.
          </p>
          <div className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 text-emerald-400 text-[11px] font-semibold px-2.5 py-1 rounded">
            <ShieldCheck size={14} />
            <span>Certified Treatment Platform</span>
          </div>
        </div>

        {/* Column 2: Quick Navigation Links */}
        <div className="space-y-4">
          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Quick Navigation</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
            {[
              { name: 'Home', path: '/' },
              { name: 'About Us', path: '/about' },
              { name: 'Facilities', path: '/facilities' },
              { name: 'Our Team', path: '/team' },
              { name: 'Contact Info', path: '/contact' }
            ].map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className="hover:text-sky-400 transition-colors inline-flex items-center gap-1 group"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Channels */}
        <div className="space-y-4">
          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Emergency Helplines</h4>
          <ul className="space-y-3 text-xs sm:text-sm font-medium">
            <li>
              <a href="tel:9239003081" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <Phone size={14} className="text-emerald-500" />
                <span>+91 9239003081 (Primary)</span>
              </a>
            </li>
            <li>
              <a href="tel:8172032937" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <Phone size={14} className="text-emerald-500" />
                <span>+91 8172032937 (Alternate)</span>
              </a>
            </li>
            <li className="flex items-start gap-2 text-slate-400 pt-1">
              <Clock size={14} className="text-sky-500 mt-0.5 flex-shrink-0" />
              <span className="leading-tight">Admissions Open: 24 Hours / 7 Days</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Location Matrix */}
        <div className="space-y-4">
          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Our Center Campus</h4>
          <div className="flex items-start gap-2 text-xs sm:text-sm font-medium leading-relaxed">
            <MapPin size={16} className="text-rose-500 mt-0.5 flex-shrink-0" />
            <p className="text-slate-400">
              Shriram Chowk Kuju,<br />
              Bypass Road Murpa,<br />
              Ramgarh, Jharkhand - 825316
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Strip */}
      <div className="max-w-7xl mx-auto border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-slate-500 font-medium">
        <p>© {currentYear} Ramgarh New Turning Point Foundation. All Rights Reserved.</p>
        <p className="text-slate-600">Designed with absolute privacy and medical compliance guidelines.</p>
      </div>
    </footer>
  );
};

export default Footer;