import React from 'react';
import { MapPin, Phone, QrCode, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-16 px-4 md:px-8 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left 5 Columns: Address & Communication Details */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-sky-400">
            Get In Touch With Us
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            If a loved one is struggling with addiction, don't wait. Reach out to our emergency operators instantly. Available 24 hours a day.
          </p>

          <div className="space-y-4 text-sm">
            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="text-sky-400 flex-shrink-0 mt-1" size={18} />
              <p className="text-slate-200">
                <strong>Address:</strong><br />
                Sri Ram Chowk Kuju, Bypass Road Murpa,<br />
                Ramgarh, Jharkhand, PIN - 825316
              </p>
            </div>

            {/* Calling Info */}
            <div className="flex items-start gap-3">
              <Phone className="text-emerald-400 flex-shrink-0 mt-1" size={18} />
              <div>
                <p className="text-slate-200 font-semibold">Emergency Contacts:</p>
                <p className="text-lg font-bold text-white tracking-wide mt-1">
                  <a href="tel:9239003081" className="hover:underline">9239003081</a>
                </p>
                <p className="text-lg font-bold text-white tracking-wide">
                  <a href="tel:8172032937" className="hover:underline">8172032937</a>
                </p>
              </div>
            </div>
          </div>

          {/* QR Scan Simulation Block matching card assets */}
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center gap-4 w-fit">
            <div className="bg-white p-2 rounded-lg text-slate-900">
              <QrCode size={55} />
            </div>
            <div className="text-xs text-slate-300 max-w-xs">
              <p className="font-bold text-sky-400 uppercase">Digital Card Access</p>
              <p className="mt-1">Scan QR codes located on our admission desks to download our authentic maps and verified contact profiles directly to your phone.</p>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Web Inquiry Form */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4">Send a Confidential Consultation Request</h3>
          
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Your Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Message / Patient Details</label>
              <textarea rows="4" placeholder="Briefly write about the dependency stage or symptoms..." className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 resize-none"></textarea>
            </div>

            <button type="submit" className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 rounded-lg shadow-lg text-sm transition-all">
              Submit Secure Request
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;