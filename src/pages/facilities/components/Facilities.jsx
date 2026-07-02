import React from 'react';
import { EyeOff, Users, Activity, HeartHandshake, Utensils, Home } from 'lucide-react';

const Facilities = () => {
  const facilityData = [
    {
      icon: <EyeOff className="text-sky-500" size={24} />,
      title: "Confidential Environment",
      desc: "Complete privacy and high identity protection guaranteed for all patients during residency."
    },
    {
      icon: <Users className="text-sky-500" size={24} />,
      title: "Expert Medical Team",
      desc: "Supervised closely by a highly experienced panel of visiting doctors and specialized psychiatrists."
    },
    {
      icon: <Activity className="text-sky-500" size={24} />,
      title: "Yoga & Meditation",
      desc: "Daily physical exercises, yoga alignments, and mental discipline meditation schedules."
    },
    {
      icon: <Users className="text-sky-500" size={24} />,
      title: "Therapy & Group Counseling",
      desc: "Consistent peer group reviews, individual psych evaluation, and behavioral rebuilding programs."
    },
    {
      icon: <HeartHandshake className="text-sky-500" size={24} />,
      title: "Family Consultations",
      desc: "Regular family interaction guidance sessions to construct post-rehab supportive atmospheres."
    },
    {
      icon: <Utensils className="text-sky-500" size={24} />,
      title: "Nutritious Meals & Stay",
      desc: "Highly hygienic standard living environment fitted with fresh, highly nutritious diet meals."
    }
  ];

  return (
    <section id="facilities" className="py-16 px-4 md:px-8 bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto space-y-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our Professional Facilities</h2>
          <p className="text-sm text-slate-500">
            We provide institutional support systems designed to target psychological recovery and long-term sobriety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilityData.map((fac, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4">
              <div className="bg-sky-50 w-12 h-12 rounded-lg flex items-center justify-center">
                {fac.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800">{fac.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{fac.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Facilities;