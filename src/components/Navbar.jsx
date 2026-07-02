import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';

const Navbar = function () {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'OurTeam', path: '/OurTeam' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    // NORMAL FONT VARIANT: 'font-sans' standard sans-serif system fonts use karega jo bilkul normal aur clean dikhte hain
    <nav className="sticky top-0 w-full  py-4 px-4 md:px-8 flex items-center justify-between bg-white text-slate-700 z-50 border-b shadow-black/40 border-slate-100 shadow-sm font-sans ">
      
      {/* Logo & Title */}
      <div className='flex items-center gap-3'>
        <div>
          <Logo />
        </div>
        {/* font-sans aur tracking-normal se letters ke beech ka stylized gap normal ho jayega */}
        <h1 className="text-xs sm:text-sm md:text-base font-bold tracking-normal text-slate-800 uppercase font-sans">
          Ramgarh New Turning Point <span className="text-sky-600 font-extrabold">Foundation</span>
        </h1>
      </div>

      {/* Desktop Navigation Links */}
      <div className='hidden lg:flex items-center gap-2 text-sm font-medium font-sans'>
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="text-slate-600 hover:text-sky-600 hover:bg-slate-50 px-3 py-1.5 rounded transition-all duration-200"
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right Side Action Buttons */}
      <div className='flex items-center gap-3 font-sans'>
       <Button text="Call Now" phoneNumber="9239003081" />

        {/* Mobile Menu Icon */}
        <div 
          className='lg:hidden  cursor-pointer text-slate-700 hover:text-sky-600 transition-colors' 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className='absolute top-full left-0 right-0 bg-white border-t border-slate-100 flex items-center flex-col p-4 gap-1 lg:hidden shadow-xl z-50 font-sans'>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-slate-700 hover:text-sky-600 hover:bg-slate-50 p-2.5 rounded text-sm font-medium transition-all"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;