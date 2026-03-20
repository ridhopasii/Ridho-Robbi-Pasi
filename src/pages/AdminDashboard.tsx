import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Booking } from '../types';
import { 
  TrendingUp, 
  Users, 
  Package as PackageIcon, 
  Car as CarIcon, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Download,
  Filter as FilterIcon,
  RefreshCcw
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { seedInitialData } from '../utils/seedData';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activePackages: 0,
    totalUsers: 0
  });
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);

  const handleSeed = async () => {
    setIsSeeding(true);
    await seedInitialData();
    setIsSeeding(false);
    window.location.reload();
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [bookingsSnap, packagesSnap, usersSnap] = await Promise.all([
          getDocs(collection(db, 'bookings')),
          getDocs(collection(db, 'packages')),
          getDocs(collection(db, 'users'))
        ]);

        const bookings = bookingsSnap.docs.map(doc => doc.data() as Booking);
        const revenue = bookings.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);

        setStats({
          totalBookings: bookingsSnap.size,
          totalRevenue: revenue,
          activePackages: packagesSnap.docs.filter(d => d.data().status === 'active').length,
          totalUsers: usersSnap.size
        });

        setRecentBookings(bookings.slice(0, 5));
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = [
    { name: 'Sen', value: 400 },
    { name: 'Sel', value: 300 },
    { name: 'Rab', value: 600 },
    { name: 'Kam', value: 800 },
    { name: 'Jum', value: 500 },
    { name: 'Sab', value: 900 },
    { name: 'Min', value: 1100 },
  ];

  const StatCard = ({ title, value, icon: Icon, trend, color, delay }: any) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105", color)}>
          <Icon size={22} />
        </div>
        <div className={cn(
          "flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold",
          trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
        )}>
          <span>{trend > 0 ? '+' : ''}{trend}%</span>
          {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        </div>
      </div>
      <div>
        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">{value}</h3>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">Ringkasan Bisnis</h2>
          <p className="text-slate-500 font-medium">Selamat datang kembali! Berikut adalah performa bisnis Anda hari ini.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleSeed}
            disabled={isSeeding}
            className="flex items-center space-x-2 px-6 py-3 bg-white border border-obaja-orange/20 text-obaja-orange rounded-2xl font-bold text-sm hover:bg-obaja-orange/5 transition-all shadow-sm disabled:opacity-50 group"
          >
            <RefreshCcw size={18} className={cn("transition-transform duration-500", isSeeding ? "animate-spin" : "group-hover:rotate-180")} />
            <span>{isSeeding ? 'Memproses...' : 'Sinkronisasi Data'}</span>
          </button>
          <button className="flex items-center space-x-2 px-8 py-4 bg-obaja-blue text-white rounded-2xl font-bold text-sm hover:bg-obaja-blue/90 transition-all shadow-xl shadow-obaja-blue/20">
            <Download size={18} />
            <span>Ekspor Laporan</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          title="Total Pendapatan" 
          value={`Rp ${stats.totalRevenue.toLocaleString('id-ID')}`} 
          icon={TrendingUp} 
          trend={12.5}
          color="bg-obaja-blue text-white"
          delay={0.1}
        />
        <StatCard 
          title="Total Pemesanan" 
          value={stats.totalBookings} 
          icon={Calendar} 
          trend={8.2}
          color="bg-obaja-orange text-white"
          delay={0.2}
        />
        <StatCard 
          title="Paket Aktif" 
          value={stats.activePackages} 
          icon={PackageIcon} 
          trend={-2.4}
          color="bg-obaja-light text-white"
          delay={0.3}
        />
        <StatCard 
          title="Total Pengguna" 
          value={stats.totalUsers} 
          icon={Users} 
          trend={15.3}
          color="bg-slate-800 text-white"
          delay={0.4}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Chart Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-8 bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">Grafik Pendapatan</h3>
              <p className="text-sm text-slate-400 font-medium">Statistik pendapatan dalam 7 hari terakhir</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                <button className="px-4 py-2 bg-white text-slate-900 rounded-lg text-xs font-bold shadow-sm">Mingguan</button>
                <button className="px-4 py-2 text-slate-400 hover:text-slate-600 rounded-lg text-xs font-bold transition-colors">Bulanan</button>
              </div>
              <button className="p-3 bg-slate-50 text-slate-400 hover:text-slate-600 rounded-xl border border-slate-100 transition-colors">
                <FilterIcon size={20} />
              </button>
            </div>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#005696" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#005696" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} 
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} 
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff', 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                    padding: '16px'
                  }}
                  itemStyle={{fontWeight: 'bold', color: '#005696', fontSize: '13px'}}
                  labelStyle={{fontWeight: 'bold', color: '#0f172a', marginBottom: '6px', fontSize: '13px'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#005696" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Activity Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-4 bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Pemesanan Terbaru</h3>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="space-y-8">
            {recentBookings.length > 0 ? recentBookings.map((booking, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-obaja-blue group-hover:text-white transition-all duration-300 border border-slate-100 shadow-sm shadow-slate-100">
                    {booking.type === 'package' ? <PackageIcon size={24} /> : <CarIcon size={24} />}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-base group-hover:text-obaja-blue transition-colors">{booking.customerDetails.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                      {booking.type} • {booking.startDate}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 text-base mb-1">Rp {booking.totalPrice.toLocaleString('id-ID')}</p>
                  <span className={cn(
                    "text-[9px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full border",
                    booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                    booking.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                  )}>
                    {booking.status}
                  </span>
                </div>
              </div>
            )) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
                  <Calendar size={32} />
                </div>
                <p className="text-slate-400 font-medium">Belum ada pemesanan baru.</p>
              </div>
            )}
          </div>
          <button className="w-full mt-10 py-4 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-2xl font-bold text-sm transition-all border border-slate-100">
            Lihat Semua Pemesanan
          </button>
        </motion.div>
      </div>
    </div>
  );
}
