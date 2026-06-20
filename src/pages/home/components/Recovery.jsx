import React from 'react';

const Recovery = () => {
  // Nasha mukti kendra ke liye real-feel aur professional images
  const facilitiesData = [
    {
      id: 1,
      title: "Psychiatric & Medical Care",
      desc: "Experienced panel of visiting doctors, psychiatrists, and professional counselors for regular checkups.",
      // Medical Consultation & Checking Image
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      title: "100% Confidential Environment",
      desc: "Safe, secure, and fully confidential inpatient care respecting the complete privacy of every individual.",
      // Deep focus / Healing space image
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      title: "Daily Yoga & Meditation",
      desc: "Structured morning yoga sessions and meditation practices to improve mental stability and inner peace.",
      // Professional Yoga & Peaceful exercise image
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 4,
      title: "Nutritious & Hygienic Meals",
      desc: "Strictly monitored diet charts providing fresh, healthy, and highly nutritious meals cooked in clean setups.",
      // Clean, Fresh and Nutritious diet food image
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 5,
      title: "Behavioral & Group Therapy",
      desc: "Daily interactive group meetings and counseling sessions to build mutual support, moral values, and discipline.",
      // Group Discussion & Sharing circle image
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 6,
      title: "Comfortable Accommodation",
      desc: "Clean and well-ventilated residential rooms providing a peaceful atmosphere exclusively for male patients.",
      // Clean Rehab Living Space / Bed setup image
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
            Our Campus Facilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Institutional Setup & Recovery Care
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Providing high-standard treatment, clinical resources, and disciplined infrastructure for premium physical and mental healing.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {facilitiesData.map((facility) => (
            <div 
              key={facility.id} 
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="h-48 w-full overflow-hidden  bg-slate-100">
                <img 
                  src={facility.image} 
                  alt={facility.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Text Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {facility.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Recovery;