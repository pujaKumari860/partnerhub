import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiBell, FiMessageSquare, FiSearch, FiChevronDown, FiUser, FiSettings, FiLogOut, FiBookmark, FiGrid } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import { Avatar, Badge } from '../ui/Primitives';
import { notifications } from '../../data/messages';

const navLinks = [
  { to: '/browse-requests', label: 'Browse Requests' },
  { to: '/browse-people', label: 'Browse People' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--bg-glass)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-brand-500/30">
              P
            </div>
            <span className="text-lg font-extrabold tracking-tight">PartnerHub</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            {user ? (
              <>
                <Link to="/notifications" className="relative p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors">
                  <FiBell size={19} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
                  )}
                </Link>
                <Link to="/messages" className="relative p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors">
                  <FiMessageSquare size={19} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
                </Link>
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen((o) => !o)}
                    className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full hover:bg-[var(--bg-tertiary)] transition-colors"
                  >
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                    <FiChevronDown size={14} style={{ color: 'var(--text-tertiary)' }} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="card absolute right-0 mt-2 w-56 py-2 overflow-hidden"
                      >
                        <div className="px-4 py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                          <p className="font-semibold text-sm truncate">{user.name}</p>
                          <p className="text-xs truncate" style={{ color: 'var(--text-tertiary)' }}>{user.email}</p>
                        </div>
                        {[
                          { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
                          { to: '/profile', label: 'My Profile', icon: FiUser },
                          { to: '/saved', label: 'Saved Items', icon: FiBookmark },
                          { to: '/settings', label: 'Settings', icon: FiSettings },
                        ].map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-[var(--bg-tertiary)] transition-colors"
                          >
                            <item.icon size={15} /> {item.label}
                          </Link>
                        ))}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-500 hover:bg-[var(--bg-tertiary)] transition-colors"
                        >
                          <FiLogOut size={15} /> Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Log In</Link>
                <Link to="/register">
                  <button className="btn-primary">Get Started</button>
                </Link>
              </>
            )}
          </div>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-primary)' }}
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `block nav-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="flex items-center justify-between pt-3 mt-2 border-t" style={{ borderColor: 'var(--border)' }}>
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Theme</span>
                <ThemeToggle />
              </div>
              {user ? (
                <div className="pt-3 space-y-1">
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block nav-link">Dashboard</Link>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="block nav-link">My Profile</Link>
                  <button onClick={handleLogout} className="block w-full text-left nav-link text-red-500">Logout</button>
                </div>
              ) : (
                <div className="pt-3 flex gap-2">
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1">
                    <button className="btn-secondary w-full justify-center">Log In</button>
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1">
                    <button className="btn-primary w-full justify-center">Sign Up</button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
