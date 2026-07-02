import React from 'react';
import { MapPin, Phone, QrCode, ShieldCheck, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-gradient-to-br from-slate-50 via-sky-50/30 to-slate-100 text-slate-800">
      
      {/* Top Heading & Short Paragraph Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mb-4">
          Contact Our <span className="text-sky-600">Rehabilitation Centre</span>
        </h2>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Take the first step towards a healthier, <span className="text-sky-600 font-semibold">addiction-free life</span>. Connect with our dedicated support team, available 24/7 to guide you through the admission process safely and confidentially.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left 5 Columns: Address & Communication Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-100/80 px-3 py-1 rounded-full border border-sky-200">
              24/7 Helpline Support
            </span>
            <h3 className="text-2xl font-extrabold text-slate-950">
              Get In Touch <span className="text-sky-600">With Us</span>
            </h3>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed">
            If a loved one is struggling with substance abuse or mental dependency, don't wait. Our experienced consultants ensure a completely safe, medically supervised environment to help you heal.
          </p>

          <div className="space-y-5 text-sm pt-2">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="bg-sky-50 p-2.5 rounded-lg text-sky-600 flex-shrink-0 shadow-sm border border-sky-100">
                <MapPin size={20} />
              </div>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-950 text-base">Our Location:</strong><br />
                <span className="text-slate-800 font-medium">Sri Ram Chowk Kuju, Bypass Road Murpa,</span><br />
                <span className="text-slate-900 font-bold">Ramgarh, Jharkhand, PIN - 825316</span>
              </p>
            </div>

            {/* Calling Info */}
            <div className="flex items-start gap-4">
              <div className="bg-emerald-50 p-2.5 rounded-lg text-emerald-600 flex-shrink-0 shadow-sm border border-emerald-100">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-slate-950 font-bold text-base">Emergency Numbers:</p>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 mt-1">
                  <p className="text-xl font-black text-emerald-600 tracking-wide hover:text-emerald-700 transition-colors">
                    <a href="tel:9239003081" className="hover:underline">9239003081</a>
                  </p>
                  <p className="text-xl font-black text-emerald-600 tracking-wide hover:text-emerald-700 transition-colors">
                    <a href="tel:8172032937" className="hover:underline">8172032937</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Trust Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm">
              <ShieldCheck className="text-emerald-500" size={18} />
              <span>100% Confidential Care</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm">
              <Clock className="text-sky-500" size={18} />
              <span>Immediate Admission</span>
            </div>
          </div>

          {/* QR Scan Block */}
          <div className="bg-white border border-slate-200/60 p-4 rounded-2xl flex items-center gap-4 shadow-sm w-fit">
            <div className="bg-slate-50 p-2 rounded-lg text-slate-900 border border-slate-200">
              <QrCode size={55} className="text-slate-800" />
            </div>
            <div className="text-xs text-slate-600 max-w-xs">
              <p className="font-extrabold text-sky-600 uppercase tracking-wider">Digital Access Card</p>
              <p className="mt-1 text-slate-500 leading-normal">Scan the QR code to instantly save our verified clinic contacts and verified navigation maps directly on your smartphone.</p>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Web Inquiry Form & Live Map */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Consultation Form */}
          <div className="bg-white border  border-slate-200/60 p-6 md:p-8 rounded-2xl shadow-md backdrop-blur-sm">
            <h3 className="text-xl font-extrabold text-slate-950 mb-1">
              Send a <span className="text-sky-600">Confidential</span> Consultation Request
            </h3>
            <p className="text-xs text-slate-500 mb-5 font-medium">Your details remain completely private. None of your shared medical information is stored or leaked publicly.</p>
            
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Your Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-50/60 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Active Phone Number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-slate-50/60 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Message / Case History Summary</label>
                <textarea rows="3" placeholder="Briefly specify dependency timeline, major addiction symptoms, or general medical history..." className="w-full bg-slate-50/60 border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white transition-all resize-none placeholder:text-slate-400"></textarea>
              </div>

              <button type="submit" className="w-full bg-sky-500 hover:bg-sky-600 text-white font-extrabold py-3 rounded-lg shadow-md hover:shadow-lg text-sm transition-all tracking-wider uppercase">
                Submit Secure Details
              </button>
            </form>
          </div>

        

        </div>

      </div>
      
        {/* Map Section */}
<div className="mt-10 bg-white border border-slate-200/60 p-2 rounded-2xl shadow-md h-[480px] overflow-hidden group">
  <iframe 
    title="Sri Ram Chowk Location Map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.428713834415!2d85.5085112738919!3d23.73208678948186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f48d001d6c480f%3A0xb1b9a8c0fd4a28a3!2sSri%20Ram%20Chowk!5e0!3m2!1sen!2sin!4v1782990967800!5m2!1sen!2sin" 
    className="w-full h-full rounded-xl border-0 grayscale-[10%] group-hover:grayscale-0 transition-all duration-300"
    allowFullScreen={true}
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>
</div>
    </section>
  );
};

export default Contact;