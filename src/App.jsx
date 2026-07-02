import React from 'react';
import { Routes, Route } from "react-router-dom";
import Home from './pages/home/Pages'; // Duplicate import aur Home icon ka conflict theek kiya
import About from './pages/about/Pages';
import Facilities from './pages/facilities/Pages';
import Gallery from './pages/gallery/Pages';
import OurTeam from './pages/ourteam/Pages'; // Corrected import path for OurTeam component
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Contact from './pages/contact/Pages'; // Corrected import path for Contact component

const App = () => {
  return (
    <div className="bg-slate-50 min-h-screen selection:bg-sky-500 selection:text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/facilities" element={<Facilities />} /> 
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/ourteam" element={<OurTeam />} />
         <Route path="/contact" element={<Contact />} /> 
       
      </Routes>
      <Footer />
    </div>
  );
}

export default App;