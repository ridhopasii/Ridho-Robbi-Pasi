import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import { MapPin, Star, ArrowRight, Shield, Clock, Heart, Globe, Award, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredPackages = [
    {
      id: '1',
      name: 'Eksotisme Raja Ampat',
      price: 12500000,
      duration: '5D 4N',
      image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&q=80&w=1000',
      rating: 4.9,
      location: 'Papua Barat',
    },
    {
      id: '2',
      name: 'Magis Pulau Bali',
      price: 4500000,
      duration: '3D 2N',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1000',
      rating: 4.8,
      location: 'Bali',
    },
    {
      id: '3',
      name: 'Petualangan Bromo',
      price: 2800000,
      duration: '2D 1N',
      image: 'https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?auto=format&fit=crop&q=80&w=1000',
      rating: 4.7,
      location: 'Jawa Timur',
    },
  ];

  return (
    <div className="bg-white">
      <Hero />

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-toba-green rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-toba-accent rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Happy Travelers', value: '150k+', icon: Heart },
              { label: 'Destinations', value: '250+', icon: MapPin },
              { label: 'Years Experience', value: '15+', icon: Award },
              { label: 'Tour Packages', value: '500+', icon: Compass },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-toba-green/20 rounded-xl text-toba-green mb-4">
                  <stat.icon size={24} />
                </div>
                <h3 className="text-4xl font-black mb-2 tracking-tight">{stat.value}</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-px w-8 bg-toba-green" />
                <span className="text-toba-green font-black text-xs uppercase tracking-[0.3em]">Top Destinations</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
                Featured <span className="text-toba-green">Packages</span>
              </h2>
            </div>
            <Link
              to="/packages"
              className="flex items-center space-x-3 text-sm font-black text-slate-900 uppercase tracking-widest hover:text-toba-green transition-colors group"
            >
              <span>View All Tours</span>
              <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-toba-green group-hover:text-white transition-all">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredPackages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative h-[450px] rounded-[2.5rem] overflow-hidden mb-8 premium-shadow">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                  
                  <div className="absolute top-8 left-8">
                    <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center space-x-2 shadow-xl">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      <span className="font-black text-slate-900 text-xs">{pkg.rating}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center text-toba-green text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                      <MapPin size={12} className="mr-2" />
                      <span>{pkg.location}</span>
                    </div>
                    <h3 className="text-3xl font-black text-white mb-6 tracking-tight leading-tight">{pkg.name}</h3>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Duration</p>
                        <p className="text-white font-bold">{pkg.duration}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Price</p>
                        <p className="text-2xl font-black text-white">
                          <span className="text-xs font-bold text-toba-green mr-1">IDR</span>
                          {pkg.price.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6 pt-12">
                  <img src="https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800" alt="Travel" className="rounded-[2rem] shadow-2xl" />
                  <img src="https://images.unsplash.com/photo-1523233127132-4eb7722d404b?auto=format&fit=crop&q=80&w=800" alt="Travel" className="rounded-[2rem] shadow-2xl" />
                </div>
                <div className="space-y-6">
                  <img src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=800" alt="Travel" className="rounded-[2rem] shadow-2xl" />
                  <img src="https://images.unsplash.com/photo-1559592442-7e182c9403db?auto=format&fit=crop&q=80&w=800" alt="Travel" className="rounded-[2rem] shadow-2xl" />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-toba-green text-white p-10 rounded-[2.5rem] shadow-2xl hidden md:block">
                <p className="text-5xl font-black mb-2">15+</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Years of Excellence</p>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="h-px w-8 bg-toba-green" />
                <span className="text-toba-green font-black text-xs uppercase tracking-[0.3em]">Why Choose Us</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-10 tracking-tight leading-tight">
                We Provide the Best <br />
                <span className="text-toba-green">Travel Experience</span>
              </h2>
              
              <div className="space-y-10">
                {[
                  {
                    icon: Shield,
                    title: 'Secure & Reliable',
                    desc: 'Your safety is our priority. We provide comprehensive insurance and secure payment options.',
                    color: 'text-toba-green bg-toba-green/5',
                  },
                  {
                    icon: Clock,
                    title: '24/7 Premium Support',
                    desc: 'Our dedicated team is available around the clock to assist you during your journey.',
                    color: 'text-emerald-600 bg-emerald-50',
                  },
                  {
                    icon: Globe,
                    title: 'Global Network',
                    desc: 'Access to exclusive destinations and local experiences through our extensive partner network.',
                    color: 'text-purple-600 bg-purple-50',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start space-x-6"
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <item.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-slate-900 mb-2 tracking-tight">{item.title}</h4>
                      <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000" alt="Travel" className="w-full h-full object-cover" />
          </div>
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tight">Ready to Start Your <br /> Next Adventure?</h2>
            <p className="text-lg text-slate-400 mb-12 font-medium leading-relaxed">
              Join thousands of happy travelers who have explored Indonesia with us. Get exclusive offers and personalized itineraries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="bg-toba-green text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-toba-green/80 transition-all shadow-2xl shadow-toba-green/20">
                Book a Tour
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-white/20 transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
