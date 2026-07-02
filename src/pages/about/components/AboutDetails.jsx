import React from 'react';
import { Phone, MapPin, Award, ShieldCheck, Heart, Users, Activity, Sparkles } from 'lucide-react';

const AboutDetails = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 py-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* SECTION 1: HEADER SECTION */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-md inline-flex items-center gap-1">
            <Sparkles size={12} /> A Brand New Beginning
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Clinical Methodology & Commitment
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto font-medium">
            De-addiction is not a single-day event; it is a structured journey driven by environment, discipline, and systematic care.
          </p>
        </div>

        {/* SECTION 2: HEADER IMAGE BLOCK */}
        <div className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-xl shadow-slate-200/50">
          <div className="aspect-[16/9] w-full rounded-xl bg-slate-100 flex items-center justify-center relative overflow-hidden group">
            <img src="https://media.istockphoto.com/id/1302675611/photo/doctor-checking-pulse-rate-of-patient-stock-photo.jpg?s=612x612&w=0&k=20&c=rO0PT78MKwr566iMp3nl6MdJgb-Vi2xE-yMpfU4Ttag=" alt="Rehabilitation therapy session setup"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
          </div>
        </div>

        {/* SECTION 3: STRUCTURED NARRATIVE PARAGRAPHS */}
        <div className="bg-white border border-slate-200 p-6 md:p-10 rounded-2xl shadow-sm space-y-6 text-sm sm:text-base leading-relaxed text-slate-600 font-medium">
          
          <div className="border-l-4 border-sky-500 pl-4 py-1 bg-sky-50/50 rounded-r-lg">
            <p className="text-slate-900 font-semibold">
              Our Vision: We do not merely separate a patient from chemical substances—we rebuild their entire lifestyle.
            </p>
          </div>

          <p>
            Addiction is not a voluntary moral failure or a simple habit; it is a complex psychological and physiological illness that progressively destabilizes an individual and tears family structures apart. At our center, we provide patients with a safe, secure, highly disciplined, and stress-free therapeutic environment. By integrating medical detoxification to safely cleanse the physical system with intensive psychiatric counseling, we guide the human mind away from chemical dependencies and toward purposeful choices.
          </p>
          
          <p>
            Our core daily treatment curriculum initiates with guided morning yoga and deep mindfulness meditation, structured specifically to stabilize a restless mind. This is followed closely by individual assessment routines and interactive group therapy sessions, where patients are encouraged to express their root conflicts and emotional trauma under zero judgment. Concurrently, a carefully managed, nutrient-rich balanced diet plan is put into effect to accelerate bodily healing and replace critical physiological resources drained by prolonged substance intake.
          </p>

          <p>
            We strongly emphasize that true rehabilitation extends far past the day of a patient\'s physical discharge. Long-term sobriety relies heavily on an informed, empathetic home ecosystem. For this reason, we host strategic family integration programs, educating households on managing the recovery phase post-treatment. We train families to avoid regression loops, neutralize old domestic friction, and establish a constructive atmosphere that respects the recovering individual\'s dignity.
          </p>
        </div>

  

      </div>
            {/* SECTION 4: QUICK HIGHLIGHTS */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
  
  {/* CARD 1: Confidential Care */}
  <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-2 hover:border-emerald-300 transition-all duration-300 ease-out group">
    <div className="mx-auto w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <ShieldCheck size={26} />
    </div>
    <div className="space-y-2">
      <h4 className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
        100% Confidential Care
      </h4>
      <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
        The medical identities and therapeutic histories of our patients are strictly masked, encrypted, and structurally protected under total professional jurisdiction.
      </p>
    </div>
  </div>

  {/* CARD 2: Clinical Monitoring */}
  <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-xl hover:shadow-sky-500/5 hover:-translate-y-2 hover:border-sky-300 transition-all duration-300 ease-out group">
    <div className="mx-auto w-14 h-14 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <Activity size={26} />
    </div>
    <div className="space-y-2">
      <h4 className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
        Clinical Monitoring
      </h4>
      <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
        Physical vital metrics, body detoxification levels, and psychiatric recovery progress are closely evaluated weekly by consulting clinicians and counselors.
      </p>
    </div>
  </div>

  {/* CARD 3: Empathetic Atmosphere */}
  <div className=" bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-2 hover:border-amber-300 transition-all duration-300 ease-out group">
    <div className="mx-auto w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <Users size={26} />
    </div>
    <div className="space-y-2">
      <h4 className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
        Empathetic Atmosphere
      </h4>
      <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
        We operate with structural compassion and absolute zero physical coercion—focusing entirely on behavioral restructuring and gentle reformative healing.
      </p>
    </div>
  </div>

</div>
    </div>
  );
};

export default AboutDetails;