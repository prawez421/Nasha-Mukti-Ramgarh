import React from 'react';
import { Clock, UserCheck, Sun, Users, Apple, Shield } from 'lucide-react';

const Facilities = () => {
  // Har facility ke liye usse match karta hua custom icon aur description
  const facilitiesData = [
    {
      name: "24/7 Care & Monitoring",
      desc: "Round-the-clock supervisor and staff support to ensure patient safety at all times.",
      icon: <Clock size={22} className="text-sky-600" />
    },
    {
      name: "Experienced Doctors",
      desc: "Regular visits by qualified medical practitioners and psychiatric specialists.",
      icon: <UserCheck size={22} className="text-sky-600" />
    },
    {
      name: "Yoga & Meditation",
      desc: "Daily morning routine focused on mental stability, clarity, and physical strength.",
      icon: <Sun size={22} className="text-sky-600" />
    },
    {
      name: "Family Counseling",
      desc: "Special interaction sessions to heal relationships and build post-rehab support.",
      icon: <Users size={22} className="text-sky-600" />
    },
    {
      name: "Healthy & Nutritious Food",
      desc: "Hygienically prepared balanced diet charts designed for fast physical recovery.",
      icon: <Apple size={22} className="text-sky-600" />
    },
    {
      name: "Safe & Secure Environment",
      desc: "A completely drug-free, highly disciplined, and protective campus for male patients.",
      icon: <Shield size={22} className="text-sky-600" />
    }
  ];

  return (
    // NEW CLEAN DESIGN: Soft sky blue tinted border and white background setup
    <section className="bg-white py-16 px-4 md:px-8 font-sans border-t border-slate-100">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Key Institutional Facilities
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            A structured structure built to provide security, health tracking, and disciplined transformation.
          </p>
        </div>

        {/* 3-Column List Grid Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilitiesData.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 flex gap-4 items-start shadow-sm hover:bg-white hover:border-sky-300 hover:shadow-md transition-all duration-300 group"
            >
              {/* Floating Icon Box */}
              <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-inner group-hover:bg-sky-50 group-hover:border-sky-200 transition-colors">
                {item.icon}
              </div>

              {/* Text Area */}
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900 group-hover:text-sky-700 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Facilities;