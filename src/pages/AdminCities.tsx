import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { City } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Search, MapPin, X, Save } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn } from '../utils/cn';

export default function AdminCities() {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<City | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const { register, handleSubmit, reset, setValue } = useForm<Partial<City>>();

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    setLoading(true);
    try {
      const citySnap = await getDocs(collection(db, 'cities'));
      setCities(citySnap.docs.map(d => ({ id: d.id, ...d.data() } as City)));
    } catch (error) {
      console.error('Error fetching cities:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: any) => {
    try {
      if (editingCity) {
        await updateDoc(doc(db, 'cities', editingCity.id), data);
      } else {
        await addDoc(collection(db, 'cities'), data);
      }
      setIsModalOpen(false);
      setEditingCity(null);
      reset();
      fetchCities();
    } catch (error) {
      console.error('Error saving city:', error);
    }
  };

  const handleEdit = (city: City) => {
    setEditingCity(city);
    setValue('name', city.name);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus wilayah ini?')) {
      await deleteDoc(doc(db, 'cities', id));
      fetchCities();
    }
  };

  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">Manajemen Wilayah</h2>
          <p className="text-slate-500 font-medium">Kelola kategori wilayah atau kota untuk paket wisata Anda.</p>
        </div>
        <button
          onClick={() => {
            setEditingCity(null);
            reset();
            setIsModalOpen(true);
          }}
          className="bg-toba-green text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 hover:bg-toba-green/90 transition-all shadow-xl shadow-green-100 group"
        >
          <Plus size={20} className="transition-transform group-hover:rotate-90" />
          <span>Tambah Wilayah Baru</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari wilayah..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-toba-green font-medium transition-all"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Nama Wilayah</th>
                <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={2} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 border-4 border-green-100 border-t-toba-green rounded-full animate-spin mb-4"></div>
                      <p className="text-slate-400 font-medium">Memuat data wilayah...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredCities.length > 0 ? filteredCities.map((city, index) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={city.id} 
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-toba-green/10 rounded-xl flex items-center justify-center text-toba-green">
                        <MapPin size={20} />
                      </div>
                      <p className="font-bold text-slate-900 text-lg group-hover:text-toba-green transition-colors">{city.name}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEdit(city)} 
                        className="p-3 text-slate-400 hover:text-toba-green hover:bg-green-50 rounded-xl transition-all border border-transparent hover:border-green-100"
                        title="Edit Wilayah"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(city.id)} 
                        className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100"
                        title="Hapus Wilayah"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              )) : (
                <tr>
                  <td colSpan={2} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
                        <MapPin size={32} />
                      </div>
                      <p className="text-slate-400 font-medium">Tidak ada wilayah yang ditemukan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[3rem] w-full max-w-md overflow-hidden shadow-2xl border border-white/20"
            >
              <div className="p-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 tracking-tight">
                    {editingCity ? 'Edit Wilayah' : 'Tambah Wilayah Baru'}
                  </h3>
                  <p className="text-slate-500 font-medium mt-1">Masukkan nama wilayah atau kota.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-white rounded-2xl transition-all border border-transparent hover:border-slate-100 text-slate-400 hover:text-slate-900">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit(onSubmit)} className="p-10 space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Nama Wilayah</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input
                      {...register('name', { required: true })}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-toba-green font-bold text-slate-900 transition-all"
                      placeholder="Contoh: Medan, Samosir, Berastagi"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-8 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="bg-toba-green text-white px-12 py-4 rounded-2xl font-bold hover:bg-toba-green/90 transition-all shadow-xl shadow-green-100 flex items-center space-x-2"
                  >
                    <Save size={20} />
                    <span>{editingCity ? 'Simpan Perubahan' : 'Tambah Wilayah'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
