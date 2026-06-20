import React from 'react';
import { Phone } from 'lucide-react';

// Humne yahan 'text' aur 'phoneNumber' ko as a prop pass kiya hai
// Default values bhi set kar di hain taaki agar kuch na bhein toh error na aaye
function Button({ text = "Call Now", phoneNumber = "9239003081" }) {
  return (
    <a 
      href={`tel:${phoneNumber}`} 
      className="bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded font-semibold text-white text-xs sm:text-sm flex items-center gap-1.5 shadow-sm transition-all inline-flex"
    >
      <Phone size={14} />
      <span>{text}</span>
    </a>
  );
}

export default Button;