import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Car, BookOpen, Users, LogOut, Menu, X, Bell, Search, User, MapPin } from 'lucide-react';
import { useState } from 'react';
import { auth } from '../firebase';
import { useStore } from '../store/useStore';
import { cn } from '../utils/cn';

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useStore();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Package, label: 'Paket Wisata', path: '/admin/packages' },
    { icon: MapPin, label: 'Wilayah', path: '/admin/cities' },
    { icon: Car, label: 'Armada Mobil', path: '/admin/cars' },
    { icon: BookOpen, label: 'Pemesanan', path: '/admin/bookings' },
    { icon: Users, label: 'Pengguna', path: '/admin/users' },
  ];

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      {/* Sidebar */}
      <aside
        className={cn(
          "bg-slate-900 text-white transition-all duration-500 flex flex-col fixed inset-y-0 left-0 z-50 lg:relative shadow-2xl shadow-slate-900/20",
          isSidebarOpen ? 'w-72' : 'w-24'
        )}
      >
        {/* Sidebar Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/5">
          {isSidebarOpen ? (
            <Link to="/admin" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-toba-green rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-toba-green/20">
                W
              </div>
              <span className="font-bold text-xl tracking-tight">Wonderful<span className="text-toba-accent">Toba</span></span>
            </Link>
          ) : (
            <div className="w-10 h-10 bg-toba-green rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto">
              W
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="hidden lg:flex p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-grow py-8 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center h-14 rounded-2xl transition-all duration-300 group relative",
                  isActive 
                    ? "bg-toba-green text-white shadow-lg shadow-toba-green/20" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white",
                  !isSidebarOpen && "justify-center"
                )}
              >
                <item.icon size={22} className={cn(isActive ? "text-white" : "group-hover:text-toba-accent transition-colors")} />
                {isSidebarOpen && (
                  <span className="ml-4 font-bold text-sm tracking-wide">{item.label}</span>
                )}
                {!isSidebarOpen && (
                  <div className="absolute left-full ml-4 px-3 py-2 bg-slate-800 text-white text-xs font-bold rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center h-14 rounded-2xl text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition-all duration-300 w-full group relative",
              !isSidebarOpen && "justify-center"
            )}
          >
            <LogOut size={22} />
            {isSidebarOpen && <span className="ml-4 font-bold text-sm tracking-wide">Keluar</span>}
            {!isSidebarOpen && (
              <div className="absolute left-full ml-4 px-3 py-2 bg-rose-500 text-white text-xs font-bold rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                Keluar
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col min-h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center flex-1">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
              className="lg:hidden p-2 mr-4 hover:bg-slate-100 rounded-xl transition-colors text-slate-500"
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 w-full max-w-md group focus-within:ring-2 focus-within:ring-toba-green/20 focus-within:border-toba-green/50 transition-all">
              <Search size={18} className="text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder="Cari data, laporan, atau pengguna..." 
                className="bg-transparent border-none focus:ring-0 text-sm font-medium text-slate-600 placeholder:text-slate-400 w-full"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2.5 text-slate-400 hover:text-toba-green hover:bg-toba-green/5 rounded-xl transition-all">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>

            <div className="h-10 w-px bg-slate-200" />

            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 leading-none mb-1">{user?.name || 'Admin User'}</p>
                <p className="text-[10px] font-bold text-toba-green uppercase tracking-widest">{user?.role || 'Staff'}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm overflow-hidden group cursor-pointer hover:border-toba-green transition-colors">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={24} className="group-hover:text-toba-green transition-colors" />
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-grow overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
