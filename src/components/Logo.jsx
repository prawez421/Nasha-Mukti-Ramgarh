import React from 'react';

const Logo = () => {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Glowing Circle (Medical Blue Theme) */}
      <div className="w-11 h-11 bg-gradient-to-tr from-sky-600 to-emerald-500 rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-all duration-300">
        
        {/* Inner Dark Circle */}
        <div className="w-9 h-9 bg-slate-900 rounded-full flex items-center justify-center">
          
          {/* Custom SVG Icon (Insaan jo naye jeevan/freedom ki taraf hath utha raha hai - Transformation Icon) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-sky-400"
          >
            {/* Head */}
            <circle cx="12" cy="5" r="2" fill="currentColor" className="text-emerald-400" />
            {/* Arms raised in victory/freedom */}
            <path d="M5 12c2-1 4-2 7-2s5 1 7 2" />
            {/* Body/Spine */}
            <path d="M12 10v7" />
            {/* Legs moving forward */}
            <path d="M9 22l3-5 3 5" />
          </svg>
          
        </div>
      </div>
      
      {/* Decorative Small Dot representing turning point/direction */}
      <span className="absolute top-0 right-0 flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
    </div>
  );
};

export default Logo;