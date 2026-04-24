import React from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Ticket, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  Search,
  User,
  Settings,
  Sun,
  Moon,
  Megaphone,
  ChevronRight,
  Command,
  Layout
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../../lib/utils';
import { Footer } from '../components/Footer';

export const DashboardLayout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdminOrTech = user?.role === 'ADMIN' || user?.role === 'TECHNICIAN';

  const navItems = [
    ...(!isAdminOrTech ? [{ icon: <LayoutDashboard size={18} />, label: 'Campus Pulse', path: '/' }] : []),
    
    // Management Tools (Role Specific)
    ...(user?.role === 'ADMIN' ? [
      { icon: <Layout size={18} />, label: 'Admin Console', path: '/admin/overview' },
      { icon: <Settings size={18} />, label: 'Resources', path: '/admin/resources' },
      { icon: <Calendar size={18} />, label: 'Manage Bookings', path: '/admin/bookings' },
      { icon: <Megaphone size={18} />, label: 'Publish Notice', path: '/admin/notices' }
    ] : []),
    ...(user?.role === 'TECHNICIAN' ? [
      { icon: <Layout size={18} />, label: 'Tech Console', path: '/technician/overview' },
      { icon: <Ticket size={18} />, label: 'Task Inbox', path: '/technician/tickets' }
    ] : []),

    // Universal Campus Services
    ...(user?.role !== 'ADMIN' ? [{ icon: <Calendar size={18} />, label: 'Book Facility', path: '/bookings' }] : []),
    ...(!isAdminOrTech ? [{ icon: <Calendar size={18} />, label: 'My Bookings', path: '/my-bookings' }] : []),
    { icon: <Ticket size={18} />, label: 'Support Tickets', path: '/tickets' },
    { icon: <Bell size={18} />, label: 'Notifications', path: '/notifications' },
  ];

  const NavLinks = ({ className, itemClassName }: { className?: string, itemClassName?: (isActive: boolean) => string }) => (
    <nav className={className}>
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={() => setIsMobileMenuOpen(false)}
          className={({ isActive }) => itemClassName ? itemClassName(isActive) : cn(
            "flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 group relative text-[13px] font-semibold",
            isActive 
              ? "text-accent bg-accent/5" 
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/50"
          )}
        >
          <span className="shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
            {item.icon}
          </span>
          <span>
            {item.label}
          </span>
          {location.pathname === item.path && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute bottom-0 left-2 right-2 h-0.5 bg-accent rounded-full"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className={cn(
      "min-h-screen bg-paper text-ink font-sans flex transition-colors duration-500",
      isAdminOrTech ? "flex-row" : "flex-col"
    )}>
      {/* Sidebar for Admin/Technician */}
      {isAdminOrTech && (
        <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-card border-r border-border shrink-0">
          <div className="p-6">
            <div 
              onClick={() => navigate('/')} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="flex flex-col">
                <span className="font-bold text-lg text-ink leading-tight text-gradient">Course Hub</span>
                <span className="text-[10px] font-medium text-slate-400 tracking-wider uppercase">Smart Operations</span>
              </div>
            </div>
          </div>

          <div className="flex-1 px-4 py-2 space-y-1">
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Management</p>
            <NavLinks className="flex flex-col gap-1" />
          </div>

          <div className="p-4 border-t border-border">
            <div className="bg-surface rounded-2xl p-4 flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-slate-400">
                <User size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <p className="text-sm font-bold text-ink truncate">{user?.name}</p>
                <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tight">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors text-sm font-semibold"
            >
              <LogOut size={18} />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>
      )}

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="h-16 bg-card/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6 md:px-10 sticky top-0 z-50">
          <div className="flex items-center gap-8 flex-1">
            {!isAdminOrTech && (
              <div 
                onClick={() => navigate('/')} 
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="flex flex-col leading-none">
                  <span className="font-bold text-lg text-ink tracking-tight">Course Hub</span>
                </div>
              </div>
            )}

            {!isAdminOrTech && (
              <div className="hidden lg:block">
                <NavLinks className="flex items-center gap-1" />
              </div>
            )}
            
            {isAdminOrTech && (
              <div className="hidden lg:flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                <span>Console</span>
                <ChevronRight size={12} />
                <span className="text-accent">{location.pathname === '/' ? 'Overview' : location.pathname.split('/').pop()}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative hidden xl:block group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" size={15} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-1.5 bg-slate-100/50 dark:bg-slate-800/50 border border-transparent rounded-lg text-[13px] focus:bg-card focus:border-border transition-all w-56 outline-none"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              
              <div className="h-6 w-px bg-border mx-1" />

              <div className="relative" ref={profileMenuRef}>
                <button 
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="w-9 h-9 rounded-xl border border-border bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-accent hover:border-accent/30 transition-all"
                >
                  <User size={18} />
                </button>

                <AnimatePresence>
                  {isProfileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-3 w-64 bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-border bg-slate-50/50 dark:bg-slate-800/50">
                        <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-0.5">{user?.role}</p>
                        <p className="text-sm font-bold text-ink truncate">{user?.name}</p>
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">{user?.email || 'user@campus.hub'}</p>
                      </div>
                        <div className="p-2">
                          <button
                            onClick={() => {
                              setIsProfileMenuOpen(false);
                              navigate('/dashboard');
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-ink/60 hover:text-ink hover:bg-surface transition-all duration-200"
                          >
                            <User size={16} />
                            <span>My Profile</span>
                          </button>
                          <button
                            onClick={() => {
                              setIsProfileMenuOpen(false);
                              toggleTheme();
                            }}
                            className="w-full lg:hidden flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-ink/60 hover:text-ink hover:bg-surface transition-all duration-200"
                          >
                            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                            <span>Toggle Theme</span>
                          </button>
                        </div>
                        <div className="p-2 border-t border-border bg-red-500/5">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-bold text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200"
                          >
                            <LogOut size={16} />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex lg:hidden">
                  <button 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2.5 hover:bg-surface rounded-xl transition-all text-ink/60"
                  >
                    {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                  </button>
                </div>
              </div>
            </div>
          </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden fixed inset-0 top-20 bg-card/95 backdrop-blur-2xl z-40 p-8 flex flex-col gap-6"
            >
              <NavLinks 
                className="flex flex-col gap-2" 
                itemClassName={(isActive) => cn(
                  "flex items-center gap-5 px-6 py-4 rounded-2xl transition-all duration-300 text-[15px] font-bold relative",
                  isActive 
                    ? "bg-accent text-white shadow-xl shadow-accent/20" 
                    : "text-ink/40 hover:text-ink hover:bg-surface"
                )}
              />
              <div className="mt-auto pt-8 border-t border-border">
                <div className="flex items-center gap-4 mb-8 p-4 bg-surface rounded-2xl">
                  <div className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center text-slate-400 shrink-0">
                    <User size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-ink uppercase tracking-tight">{user?.name}</p>
                    <p className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">{user?.role}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-4 px-6 py-5 rounded-2xl bg-red-500/10 text-red-500 font-bold transition-all duration-300"
                >
                  <LogOut size={20} />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
          <Footer />
        </main>
      </div>
    </div>
  );
};
