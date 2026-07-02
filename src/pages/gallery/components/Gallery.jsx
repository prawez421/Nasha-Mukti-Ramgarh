import React, { useState } from 'react';
import { LayoutGrid, Users, Heart, Sparkles, ShieldCheck } from 'lucide-react';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // UPDATED IMAGE LINKS: Direct doctors faces and visible interaction setups
 const galleryItems = [
  {
    id: 1,
    category: "clinical",
    title: "Doctor Medical Consultation",
    desc: "Professional doctors explaining treatment plans to the patient and their family with care.",
    img: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    category: "activities",
    title: "One-on-One Counseling",
    desc: "Friendly face-to-face mental health counseling and therapy.",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    category: "campus",
    title: "Reception & Consultation Area",
    desc: "Welcoming reception where visitors receive guidance and support.",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    category: "activities",
    title: "Group Therapy Session",
    desc: "Patients participating in a supportive group discussion.",
    img: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    category: "clinical",
    title: "Medical Team Assessment",
    desc: "Doctors reviewing patient recovery plans together.",
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    category: "campus",
    title: "Recovery Campus",
    desc: "Peaceful environment designed for long-term healing and recovery.",
    img: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1200&q=80"
  }
];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 px-4 md:px-8 bg-slate-50 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Sparkles size={12} /> Center Overview
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Infrastructure & Healing Environment
          </h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Take a look inside Ramgarh New Turning Point Foundation—built for safety, care, and long-term recovery.
          </p>
        </div>

        {/* FILTER CATEGORY TABS BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl mx-auto">
          {[
            { id: 'all', label: 'All Photos', icon: <LayoutGrid size={14} /> },
            { id: 'clinical', label: 'Medical & Care', icon: <Heart size={14} /> },
            { id: 'activities', label: 'Therapy & Support', icon: <Users size={14} /> },
            { id: 'campus', label: 'Campus & Office', icon: <ShieldCheck size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide border transition-all duration-300 ${
                activeFilter === tab.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* GALLERY PHOTO GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-4">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              {/* Image Frame Wrapper */}
              <div className="h-56 w-full overflow-hidden relative bg-slate-100">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  loading="lazy"
                  onError={(e) => {
                    // Fail-safe image link with people faces
                    e.target.src = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <span className="absolute top-3 left-3 bg-slate-950/80 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded shadow-sm tracking-wider">
                  {item.category}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-1.5 bg-white border-t border-slate-50">
                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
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

export default Gallery;