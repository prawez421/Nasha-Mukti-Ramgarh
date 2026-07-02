import React from 'react';
import { Mail, ShieldCheck, Star, Award, Heart, Sparkles } from 'lucide-react';

const OurTeam = () => {
  // Realistic Medical & Counseling Team Panel
  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Alok Kumar Ranjan',
      role: 'Chief Medical Officer & Psychiatrist',
      experience: '12+ Years Experience',
      qualification: 'MBBS, MD (Psychiatry)',
      specialty: 'Medical Detoxification & Mental Health Tracking',
      img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Dr. Sandeep Pathak',
      role: 'Senior Clinical Psychologist',
      experience: '8+ Years Experience',
      qualification: 'M.Phil in Clinical Psychology',
      specialty: 'Cognitive Behavioral Therapy (CBT) & Trauma Recovery',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Amit Sharma',
      role: 'Head Addiction Counselor',
      experience: '10+ Years Experience',
      qualification: 'Certified Addiction Specialist',
      specialty: 'Relapse Prevention Blueprinting & Family Counseling',
      img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <section id="team" className="py-20 px-4 md:px-8 bg-white font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Sparkles size={12} /> Expert Panel
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Meet Our Medical & Rehabilitation Experts
          </h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Our campus is supervised 24/7 by a certified matrix of doctors, psychiatric guides, and compassionate counselors focused entirely on safe recovery.
          </p>
        </div>

        {/* TEAM CARDS GRID WITH HOVER EFFECT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group relative"
            >
              
              {/* Top Decorative Trust Pill */}
              <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm border border-slate-200/60 px-2.5 py-1 rounded-xl text-[10px] font-bold text-slate-700 flex items-center gap-1 shadow-sm">
                <Award size={12} className="text-amber-500" />
                <span>{member.experience}</span>
              </div>

              {/* Image Container with Face Zoom Effect */}
              <div className="h-72 w-full overflow-hidden bg-slate-200 relative">
                <img 
                  src={member.img} 
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    // Fail-safe backup generic doctor profile if hotlink breaks
                    e.target.src = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Member Core Data Area */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-400 font-semibold italic">
                    {member.qualification}
                  </p>
                </div>

                {/* Specific Therapy Focus Box */}
                <div className="bg-white border border-slate-200/60 p-3 rounded-xl space-y-1">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">
                    Core Focus Area
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {member.specialty}
                  </p>
                </div>

                {/* Trust Verification Stamp */}
                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1 text-slate-500">
                    <ShieldCheck size={14} className="text-emerald-500" /> Authorized Staff
                  </span>
                  <span className="text-slate-400">Verified</span>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM MOTIVATIONAL NOTE */}
        <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex p-2 bg-emerald-100/60 text-emerald-600 rounded-xl mb-1">
            <Heart size={18} />
          </div>
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Structured Family Support</h4>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Apart from our main specialist doctors, we maintain a dedicated in-house panel of nurses, yoga instructors, and nutritionists to manage everyday physical training routines perfectly.
          </p>
        </div>

      </div>
    </section>
  );
};

export default OurTeam;