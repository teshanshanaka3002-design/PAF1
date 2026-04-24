import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  Ticket, 
  Bell,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  Shield,
  Activity,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../../lib/utils';
import { bookingService, Booking } from '../../features/booking/bookingService';
import { DashboardCalendar } from '../components/DashboardCalendar';
import { WeatherWidget } from '../components/WeatherWidget';

const HERO_IMAGES = [
  "https://delko.lk/wp-content/uploads/2021/08/sliit-scaled-1-1170x533.jpg",
  "https://static.sliit.lk/wp-content/uploads/2024/07/15041028/SLIIT-Metro-Campus-welcomed-new-batch-for-July-2024-intake-2.jpeg",
  "https://static.sliit.lk/wp-content/uploads/2018/04/administrative-staff.jpg"
];

const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[75vh] min-h-[600px] bg-slate-900 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img 
            src={HERO_IMAGES[currentIndex]} 
            className="w-full h-full object-cover opacity-60"
            alt={`Campus Slide ${currentIndex + 1}`}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="z-10 w-full max-w-5xl"
        >
          <h1 className="text-5xl md:text-8xl font-extrabold text-white mb-8 tracking-tighter uppercase leading-[0.9]">
            Welcome to Course Hub
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 max-w-4xl mx-auto font-medium leading-relaxed opacity-90">
            The unified platform for smart campus orchestration, infrastructure management, and student excellence.
          </p>
        </motion.div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              currentIndex === idx ? "w-12 bg-accent shadow-glow" : "w-3 bg-white/20 hover:bg-white/40"
            )}
          />
        ))}
      </div>
    </div>
  );
};



export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // Redirect staff to their respective dashboards
    if (user?.role === 'ADMIN') {
      navigate('/admin/overview', { replace: true });
    } else if (user?.role === 'TECHNICIAN') {
      navigate('/technician/overview', { replace: true });
    }

    const fetchBookings = async () => {
      try {
        const data = await bookingService.getBookings();
        setBookings(data);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
      }
    };
    fetchBookings();
  }, [user, navigate]);

  return (
    <div className="flex flex-col bg-paper min-h-screen">
      <HeroSection />

      <div className="px-6 md:px-12 max-w-7xl mx-auto w-full mt-12 relative z-10 space-y-12 mb-20">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            label="Total Bookings" 
            value={bookings.length.toString().padStart(2, '0')} 
            icon={<Calendar size={24} />} 
            color="blue"
            trend="+2 this week"
          />
          <StatCard 
            label="Open Tickets" 
            value="03" 
            icon={<Ticket size={24} />} 
            color="orange"
            trend="Needs attention"
          />
          <StatCard 
            label="New Updates" 
            value="08" 
            icon={<Bell size={24} />} 
            color="indigo"
            trend="Last 24 hours"
          />
          <StatCard 
            label="System Health" 
            value="99%" 
            icon={<Activity size={24} />} 
            color="green"
            trend="Fully operational"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-ink">Activity Feed</h2>
                <p className="text-sm text-ink/60">Real-time campus updates and your recent activities.</p>
              </div>
              <button className="text-accent font-semibold text-sm hover:underline">View All</button>
            </div>
            
            <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-premium">
              <div className="divide-y divide-border">
                <ActivityItem 
                  title="Lab Reservation Confirmed" 
                  desc="Main Innovation Lab reservation confirmed for tomorrow, 10:00 AM." 
                  time="Just now"
                  icon={<CheckCircle2 className="text-green-500" size={20} />}
                  status="Confirmed"
                />
                <ActivityItem 
                  title="Maintenance Complete" 
                  desc="Scheduled maintenance for Block 7 Power Grid completed successfully." 
                  time="2h ago"
                  icon={<Zap className="text-blue-500" size={20} />}
                  status="Update"
                />
                <ActivityItem 
                  title="Security Alert" 
                  desc="New biometric access keys deployed for Research Wing B access." 
                  time="5h ago"
                  icon={<Shield className="text-orange-500" size={20} />}
                  status="Security"
                />
              </div>
            </div>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-premium relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Need Assistance?</h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                  Our support team is available 24/7 to help you with infrastructure issues.
                </p>
                <button 
                  onClick={() => navigate('/tickets/create')}
                  className="w-full py-4 bg-accent hover:bg-accent/90 text-white font-bold rounded-2xl transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
                >
                  Create Support Ticket <ArrowUpRight size={18} />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
            </div>

            {/* Upcoming Events */}
            <div className="bg-card border border-border rounded-3xl p-8 shadow-premium">
              <h3 className="text-lg font-bold mb-6">Upcoming Events</h3>
              <div className="space-y-6">
                <EventCard date="28" month="MAR" title="Quantum Tech Meet" location="North Hall" type="Conference" />
                <EventCard date="02" month="APR" title="Campus Career Fair" location="Main Plaza" type="Exhibition" />
              </div>
            </div>

            {/* Calendar & Weather */}
            <div className="space-y-6">
              <DashboardCalendar bookings={bookings} />
              <WeatherWidget />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function StatCard({ label, value, icon, color, trend }: { label: string, value: string, icon: React.ReactNode, color: string, trend: string }) {
  const themes: Record<string, { icon: string, bg: string, bar: string }> = {
    blue: { icon: "text-blue-500 bg-blue-500/10", bg: "from-blue-500/5 to-transparent", bar: "bg-blue-500" },
    orange: { icon: "text-orange-500 bg-orange-500/10", bg: "from-orange-500/5 to-transparent", bar: "bg-orange-500" },
    indigo: { icon: "text-indigo-500 bg-indigo-500/10", bg: "from-indigo-500/5 to-transparent", bar: "bg-indigo-500" },
    green: { icon: "text-green-500 bg-green-500/10", bg: "from-green-500/5 to-transparent", bar: "bg-green-500" },
  };

  const theme = themes[color];

  return (
    <div className="bg-card border border-border p-8 rounded-[2rem] shadow-premium hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col hover:-translate-y-1">
      {/* Background Accent */}
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50", theme.bg)} />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3", theme.icon)}>
            {icon}
          </div>
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-ink/20 px-3 py-1 bg-surface rounded-full border border-border group-hover:text-ink/60 transition-colors">
            {trend}
          </span>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-4xl font-black text-ink tracking-tight">{value}</h3>
          <p className="text-[10px] font-bold text-ink/40 uppercase tracking-[0.1em]">{label}</p>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className={cn("absolute bottom-0 left-0 right-0 h-1 transition-all duration-500 scale-x-0 group-hover:scale-x-100", theme.bar)} />
    </div>
  );
}

function ActivityItem({ title, desc, time, icon, status }: { title: string, desc: string, time: string, icon: React.ReactNode, status: string }) {
  return (
    <div className="p-6 flex gap-4 hover:bg-surface transition-colors cursor-pointer group">
      <div className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-bold text-sm text-ink truncate group-hover:text-accent transition-colors">{title}</h4>
          <span className="text-[10px] font-bold text-ink/30 uppercase">{time}</span>
        </div>
        <p className="text-xs text-ink/40 line-clamp-2 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function EventCard({ date, month, title, location, type }: { date: string, month: string, title: string, location: string, type: string }) {
  return (
    <div className="flex gap-4 items-center group cursor-pointer">
      <div className="w-12 h-14 bg-paper rounded-xl flex flex-col items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
        <span className="text-[9px] font-bold uppercase">{month}</span>
        <span className="text-lg font-bold leading-none">{date}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-0.5">{type}</p>
        <h4 className="font-bold text-sm text-ink truncate group-hover:text-accent transition-colors">{title}</h4>
        <p className="text-[10px] text-ink/40 truncate">{location}</p>
      </div>
    </div>
  );
}
