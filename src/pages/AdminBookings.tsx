import { useState, useEffect } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { Booking } from '../types';
import { Search, Filter, CheckCircle, XCircle, Clock, Eye, Calendar, User, CreditCard, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'bookings'));
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() } as Booking)));
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status });
      fetchData();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredBookings = bookings
    .filter(b => filterStatus === 'all' || b.status === filterStatus)
    .filter(b => b.customerDetails.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">Manajemen Reservasi</h2>
          <p className="text-slate-500 font-medium">Pantau dan kelola semua pesanan paket wisata dan rental mobil pelanggan.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
            <button 
              onClick={() => setFilterStatus('all')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                filterStatus === 'all' ? "bg-obaja-blue text-white shadow-lg shadow-blue-100" : "text-slate-400 hover:text-slate-600"
              )}
            >
              Semua
            </button>
            <button 
              onClick={() => setFilterStatus('pending')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                filterStatus === 'pending' ? "bg-amber-500 text-white shadow-lg shadow-amber-100" : "text-slate-400 hover:text-slate-600"
              )}
            >
              Pending
            </button>
            <button 
              onClick={() => setFilterStatus('confirmed')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                filterStatus === 'confirmed' ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100" : "text-slate-400 hover:text-slate-600"
              )}
            >
              Sukses
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari nama pelanggan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-obaja-blue font-medium transition-all"
          />
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-slate-50 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all border border-slate-100">
            <Filter size={18} />
            <span>Filter Lanjutan</span>
          </button>
          <button className="p-3 bg-slate-50 text-slate-400 hover:text-slate-600 rounded-xl border border-slate-100 transition-all">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>
      
      {/* Table Container */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Pelanggan</th>
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Layanan</th>
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Jadwal</th>
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Total Bayar</th>
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 border-4 border-blue-100 border-t-obaja-blue rounded-full animate-spin mb-4"></div>
                      <p className="text-slate-400 font-medium">Memuat data reservasi...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredBookings.length > 0 ? filteredBookings.map((booking, index) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={booking.id} 
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-obaja-blue group-hover:text-white transition-all duration-300">
                        <User size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-obaja-blue transition-colors">{booking.customerDetails.name}</p>
                        <p className="text-xs text-slate-400 font-medium">{booking.customerDetails.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                      booking.type === 'package' ? 'bg-blue-50 text-obaja-blue border-blue-100' : 'bg-orange-50 text-obaja-orange border-orange-100'
                    )}>
                      {booking.type === 'package' ? 'Paket Wisata' : 'Rental Mobil'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <div className="flex items-center space-x-1.5 text-slate-600 text-sm font-bold">
                        <Calendar size={14} className="text-obaja-blue" />
                        <span>{booking.startDate}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 ml-5">s/d {booking.endDate}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-1.5">
                      <CreditCard size={14} className="text-slate-400" />
                      <p className="font-bold text-slate-900">Rp {booking.totalPrice.toLocaleString('id-ID')}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2">
                      {booking.status === 'confirmed' && <CheckCircle size={16} className="text-emerald-500" />}
                      {booking.status === 'pending' && <Clock size={16} className="text-amber-500" />}
                      {booking.status === 'cancelled' && <XCircle size={16} className="text-rose-500" />}
                      <span className={cn(
                        "text-xs font-bold capitalize",
                        booking.status === 'confirmed' ? 'text-emerald-600' : 
                        booking.status === 'pending' ? 'text-amber-600' : 'text-rose-600'
                      )}>
                        {booking.status === 'confirmed' ? 'Sukses' : booking.status === 'pending' ? 'Menunggu' : 'Dibatalkan'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {booking.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                            className="p-2.5 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all border border-transparent hover:border-emerald-100"
                            title="Konfirmasi Pesanan"
                          >
                            <CheckCircle size={18} />
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                            className="p-2.5 text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100"
                            title="Batalkan Pesanan"
                          >
                            <XCircle size={18} />
                          </button>
                        </>
                      )}
                      <button className="p-2.5 text-slate-400 hover:text-obaja-blue hover:bg-blue-50 rounded-xl transition-all border border-transparent hover:border-blue-100">
                        <Eye size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
                        <Calendar size={32} />
                      </div>
                      <p className="text-slate-400 font-medium">Tidak ada reservasi yang ditemukan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

