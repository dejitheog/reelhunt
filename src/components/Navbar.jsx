import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Menu, X, Film, Tv, Home } from 'lucide-react';
import SearchBar from './SearchBar';
import { useFavourites } from '../context/FavouritesContext';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [hidden, setHidden]         = useState(false);
  const [lastY, setLastY]           = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { favourites } = useFavourites();
  const location = useLocation();

  useEffect(() => { setMobileOpen(false); setSearchOpen(false); }, [location]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 120);
      setLastY(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastY]);

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/movies', label: 'Movies', icon: Film },
    { to: '/tv', label: 'TV Shows', icon: Tv },
  ];

  return (
    <motion.header
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'navbar-glass' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-[60px] flex items-center gap-3 sm:gap-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-6 h-6 rounded-sm bg-cinema-amber flex items-center justify-center">
            <span className="text-black font-black text-[11px] leading-none font-body">R</span>
          </div>
          <span className="font-display font-bold text-base sm:text-[1.15rem] text-cinema-white tracking-tight">
            Reel<span className="text-cinema-amber">Hunt</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-0.5 ml-2">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-md text-[0.82rem] font-medium tracking-wide transition-all duration-150 ${
                  isActive ? 'text-cinema-white bg-white/8' : 'text-cinema-muted hover:text-cinema-text'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex-1" />

        {/* Desktop search */}
        <AnimatePresence mode="wait">
          {searchOpen ? (
            <motion.div
              key="bar"
              initial={{ opacity: 0, width: 160 }}
              animate={{ opacity: 1, width: 320 }}
              exit={{ opacity: 0, width: 160 }}
              transition={{ duration: 0.2 }}
              className="hidden md:block overflow-hidden"
            >
              <SearchBar onClose={() => setSearchOpen(false)} />
            </motion.div>
          ) : (
            <motion.button
              key="btn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex p-2 text-cinema-muted hover:text-cinema-text transition-colors"
            >
              <Search size={17} strokeWidth={1.8} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Favourites — always visible */}
        <Link to="/favourites" className="relative p-2 text-cinema-muted hover:text-cinema-text transition-colors">
          <Heart size={17} strokeWidth={1.8} />
          {favourites.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] bg-cinema-amber text-black
                             text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
              {favourites.length}
            </span>
          )}
        </Link>

        {/* Mobile search button */}
        <button
          onClick={() => { setSearchOpen(!searchOpen); setMobileOpen(false); }}
          className="md:hidden p-2 text-cinema-muted hover:text-cinema-text transition-colors"
        >
          <Search size={17} strokeWidth={1.8} />
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => { setMobileOpen(!mobileOpen); setSearchOpen(false); }}
          className="md:hidden p-1.5 text-cinema-muted hover:text-cinema-text transition-colors"
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Mobile search bar (full width) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden navbar-glass border-t border-white/5 px-4 py-3"
          >
            <SearchBar onClose={() => setSearchOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile nav menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden navbar-glass border-t border-white/5 overflow-hidden"
          >
            <nav className="px-4 py-3 flex flex-col gap-0.5">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 rounded-md text-[0.88rem] font-medium transition-all ${
                      isActive ? 'text-cinema-white bg-white/8' : 'text-cinema-muted hover:text-cinema-text'
                    }`
                  }
                >
                  <Icon size={16} strokeWidth={1.8} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
