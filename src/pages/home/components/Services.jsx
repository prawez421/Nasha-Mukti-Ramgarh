import React from 'react';
import { Wine, Pill, Brain, Users, Activity, HeartHandshake } from 'lucide-react';

const Services = () => {
  // Services data dynamic icons aur customized short text ke sath
  const servicesData = [
    {
      title: "Alcohol Addiction Treatment",
      desc: "Specialized clinical therapy and support to completely overcome chronic alcohol dependency.",
      icon: <Wine className="text-emerald-600" size={24} />
    },
    {
      title: "Drug Addiction Treatment",
      desc: "Scientific rehabilitation plans targeting chemical dependencies and substance abuse.",
      icon: <Pill className="text-emerald-600" size={24} />
    },
    {
      title: "Mental Health Support",
      desc: "Dedicated psychiatric care designed for mild mentally sick persons to restore stability.",
      icon: <Brain className="text-emerald-600" size={24} />
    },
    {
      title: "Counseling Program",
      desc: "One-on-one professional counseling and motivation classes to improve mental wellness.",
      icon: <Users className="text-emerald-600" size={24} />
    },
    {
      title: "Detoxification Treatment",
      desc: "Safe and fully monitored clinical detoxification process to clear toxic substances.",
      icon: <Activity className="text-emerald-600" size={24} />
    },
    {
      title: "Complete Rehabilitation",
      desc: "Structured daily discipline, regular moral learning, and behavioral transformation setups.",
      icon: <HeartHandshake className="text-emerald-600" size={24} />
    }
  ];

  return (
    // GREEN VARIANT BG: bg-emerald-50 (Very soft green) jo healthcare/healing theme ko match karega
    <section className="bg-emerald-50/60 py-16 px-4 md:px-8 font-sans border-t border-emerald-100">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            Our Core Specializations
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Specialized Medical Treatments
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Tailored programs crafted to provide complete physical detoxification and psychological correction.
          </p>
        </div>

        {/* New Creative Grid Design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl border border-emerald-100/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-start space-y-4 group hover:border-emerald-500"
            >
              {/* Dynamic Icon Wrapper With Soft Green Ring */}
              <div className="p-3 bg-emerald-50 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                {React.cloneElement(service.icon, {
                  className: "group-hover:text-white text-emerald-600 transition-colors"
                })}
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5">
                <h3 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;