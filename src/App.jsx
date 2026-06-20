import React from 'react';
import { Routes, Route } from "react-router-dom";
import Home from './pages/home/Pages'; // Duplicate import aur Home icon ka conflict theek kiya
import About from './pages/about/About'

const App = () => {
  return (
    <div className="bg-slate-50 min-h-screen selection:bg-sky-500 selection:text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} /> 
         {/* <Route path="/contact" element={<Contact />} /> 
        */}
      </Routes>
    </div>
  );
}

export default App;