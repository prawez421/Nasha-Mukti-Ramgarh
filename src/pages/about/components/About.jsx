import React from 'react';
import { ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 px-4 md:px-8 bg-white text-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Visual Highlight Box */}
        <div className="bg-slate-100 border border-slate-200 p-8 rounded-2xl shadow-sm text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 bg-sky-500 text-white text-xs font-bold px-4 py-1 rounded-br-xl">
            ESTABLISHED REHAB
          </div>
          <h3 className="text-5xl font-extrabold text-sky-600 mb-2">100%</h3>
          <p className="text-lg font-bold text-slate-700 uppercase tracking-wide">Dedicated Male Care</p>
          <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
            Providing specialized psychiatric rehabilitation, detoxification, and structured life correction programs.
          </p>
        </div>

        {/* Right Column: Text Information */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            About Ramgarh New Turning Point Foundation
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We are a premier premier de-addiction and rehabilitation facility located in Ramgarh, Jharkhand. 
            Our foundation focuses on helping male patients successfully break free from chronic addiction to alcohol, 
            marijuana (ganja), drugs, and other harmful substances.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            By blending scientific psychiatric care with behavioral therapy, routine physical exercise, and family intervention, 
            we create an environment where healing is inevitable. Our goal is to reintegrate individuals into society 
            with stable mental health and a clear purpose.
          </p>
          
          <div className="bg-sky-50 border border-sky-100 p-4 rounded-xl flex items-start gap-3">
            <ShieldCheck className="text-sky-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-xs sm:text-sm text-sky-800 font-medium">
              <strong>Please Note:</strong> Our special inpatient residential programs and treatment structural guidelines are engineered exclusively for <strong>Male Patients</strong>.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;