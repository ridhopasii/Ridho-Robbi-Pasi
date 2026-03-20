import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, User, LogIn, Menu, X, Globe, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { useStore } from '../store/useStore';
import { cn } from '../utils/cn';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tour Packages', path: '/packages' },
    { name: 'Car Rental', path: '/cars' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className={cn(
        "bg-slate-900 text-white py-2 transition-all duration-300 overflow-hidden",
        isScrolled ? "h-0 opacity-0" : "h-auto opacity-100"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-[11px] font-semibold tracking-wider uppercase">
          <div className="flex items-center space-x-6">
            <a href="tel:+6281234567890" className="flex items-center hover:text-toba-accent transition-colors">
              <Phone size={12} className="mr-2" />
              +62 812 3456 7890
            </a>
            <a href="mailto:info@wonderfultoba.com" className="flex items-center hover:text-toba-accent transition-colors">
              <Mail size={12} className="mr-2" />
              info@wonderfultoba.com
            </a>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <Globe size={12} className="mr-2" />
              ID | EN
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={cn(
        "transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md py-3 shadow-lg border-slate-100" 
          : "bg-white py-5 border-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-toba-green rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-toba-green/20 group-hover:scale-105 transition-transform">
                W
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-slate-900 leading-none tracking-tight">
                  WONDERFUL <span className="text-toba-green">TOBA</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mt-1">
                  Sumatera Utara Travel Experience
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-sm font-bold tracking-wide transition-all duration-200",
                    location.pathname === link.path 
                      ? "text-toba-green" 
                      : "text-slate-600 hover:text-toba-green"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden lg:flex items-center space-x-6">
              <button className="text-slate-400 hover:text-toba-green transition-colors">
                <Search size={20} />
              </button>
              <div className="h-6 w-px bg-slate-200" />
              {user ? (
                <div className="flex items-center space-x-4">
                  {user.role !== 'user' && (
                    <Link
                      to="/admin"
                      className="text-xs font-extrabold text-toba-green hover:text-toba-green/80 bg-toba-green/5 px-4 py-2 rounded-full transition-all"
                    >
                      DASHBOARD
                    </Link>
                  )}
                  <button
                    onClick={() => navigate('/profile')}
                    className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-slate-100 ring-offset-2 hover:ring-toba-green transition-all"
                  >
                    <img src={user.photoURL || 'https://picsum.photos/seed/user/100'} alt="User" referrerPolicy="no-referrer" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="bg-toba-green text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-slate-900 transition-all shadow-xl shadow-toba-green/20 flex items-center space-x-2"
                >
                  <LogIn size={18} />
                  <span>LOGIN</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-600 hover:text-toba-green transition-colors"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className={cn(
          "lg:hidden fixed inset-x-0 bg-white border-t border-slate-100 p-6 space-y-6 shadow-2xl transition-all duration-300 ease-in-out",
          isMenuOpen ? "top-full opacity-100" : "-top-[500px] opacity-0 pointer-events-none"
        )}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                "block text-lg font-bold p-2 rounded-xl transition-all",
                location.pathname === link.path 
                  ? "text-toba-green bg-toba-green/5" 
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              {link.name}
            </Link>
          ))}
          {!user && (
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center space-x-2 bg-toba-green text-white p-4 rounded-2xl font-bold"
            >
              <LogIn size={20} />
              <span>MASUK</span>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
