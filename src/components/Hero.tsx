import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Plane, Hotel, Car, Ship } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../utils/cn';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('tour');

  const tabs = [
    { id: 'tour', label: 'Tour Packages', icon: Plane },
    { id: 'hotel', label: 'Hotels', icon: Hotel },
    { id: 'car', label: 'Car Rental', icon: Car },
    { id: 'cruise', label: 'Cruise', icon: Ship },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-50">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full z-0 hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-50 z-10" />
        <img
          src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=2000"
          alt="Danau Toba Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="h-px w-12 bg-toba-green" />
              <span className="text-toba-green font-black text-xs uppercase tracking-[0.3em]">
                Explore North Sumatra with Us
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
              Discover the <br />
              <span className="text-toba-green">Magic of Toba</span>
            </h1>
            
            <p className="text-lg text-slate-500 mb-12 max-w-xl font-medium leading-relaxed">
              Experience the breathtaking landscapes of Lake Toba and the rich Batak culture with our curated premium travel packages.
            </p>

            {/* Search Widget */}
            <div className="bg-white rounded-[2rem] shadow-2xl premium-shadow p-2 max-w-4xl">
              {/* Tabs */}
              <div className="flex p-2 space-x-1 mb-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center space-x-2 px-6 py-3 rounded-2xl text-xs font-bold transition-all",
                      activeTab === tab.id 
                        ? "bg-toba-green text-white shadow-lg shadow-toba-green/20" 
                        : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                    )}
                  >
                    <tab.icon size={14} />
                    <span className="uppercase tracking-wider">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Form */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-2">
                <div className="group relative bg-slate-50 rounded-2xl p-4 transition-all hover:bg-white hover:ring-2 hover:ring-toba-green/20">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Destination</p>
                  <div className="flex items-center">
                    <MapPin size={16} className="text-toba-green mr-2" />
                    <input 
                      type="text" 
                      placeholder="Where are you going?"
                      className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-800 placeholder:text-slate-300 w-full"
                    />
                  </div>
                </div>
                
                <div className="group relative bg-slate-50 rounded-2xl p-4 transition-all hover:bg-white hover:ring-2 hover:ring-toba-green/20">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Travel Date</p>
                  <div className="flex items-center">
                    <Calendar size={16} className="text-toba-green mr-2" />
                    <input 
                      type="text" 
                      placeholder="Select your date"
                      className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-800 placeholder:text-slate-300 w-full"
                    />
                  </div>
                </div>

                <button className="bg-slate-900 text-white rounded-2xl p-4 font-black text-sm uppercase tracking-[0.2em] hover:bg-toba-green transition-all flex items-center justify-center space-x-3 group/btn">
                  <Search size={18} className="group-hover/btn:scale-110 transition-transform" />
                  <span>Search Now</span>
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex items-center space-x-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Wonderful_Indonesia_logo.svg" alt="Wonderful Indonesia" className="h-8" />
              <div className="h-4 w-px bg-slate-300" />
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/${i+10}/100`} alt="User" />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  10k+ Happy Travelers
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
