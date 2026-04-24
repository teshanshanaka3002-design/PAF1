import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { bookingService, Booking } from './bookingService';
import { useAuth } from '../../shared/context/AuthContext';
import { ConfirmModal } from '../../shared/components/ConfirmModal';

export const MyBookingsPage: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'>('ALL');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setIsLoading(true);
      try {
        const [bookingsData, resourcesData] = await Promise.all([
          bookingService.getBookings(user.id),
          bookingService.getResources()
        ]);
        
        // Enrich bookings with names for display
        const enriched = bookingsData.map(b => {
          const res = resourcesData.find(r => r.id === b.resourceId);
          // Simple fallback for old records using their creation date
          const fallbackDate = b.createdAt ? new Date(b.createdAt).toLocaleDateString() : 'Date Pending';
          
          return {
            ...b,
            resourceName: b.resourceName || res?.name || b.resourceId,
            date: b.date || fallbackDate,
            timeSlot: b.timeSlot || 'Not Specified'
          } as Booking;
        });

        // Sort by latest request at the top (newest first)
        const sorted = enriched.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        setBookings(sorted);
      } catch (error) {
        console.error('Failed to fetch bookings:', error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [user]);

  const filteredBookings = bookings.filter(b => 
    filter === 'ALL' || b.status === filter
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED': return <CheckCircle2 className="text-green-500" size={18} />;
      case 'REJECTED': return <XCircle className="text-red-500" size={18} />;
      case 'CANCELLED': return <XCircle className="text-gray-400" size={18} />;
      default: return <AlertCircle className="text-orange-500" size={18} />;
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'APPROVED': return "bg-green-500/10 text-green-600 border-green-500/20";
      case 'REJECTED': return "bg-red-500/10 text-red-600 border-red-500/20";
      case 'CANCELLED': return "bg-slate-500/10 text-slate-500 border-slate-500/20";
      default: return "bg-orange-500/10 text-orange-600 border-orange-500/20";
    }
  };

  const handleCancelClick = (id: string) => {
    setBookingToCancel(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmCancel = async (reason?: string) => {
    if (bookingToCancel && user && reason) {
      try {
        await bookingService.cancelBooking(bookingToCancel, user.id, reason);
        setBookings(prev => prev.map(b => 
          b.id === bookingToCancel ? { ...b, status: 'CANCELLED' as any } : b
        ));
      } catch (error) {
        console.error('Failed to cancel booking:', error);
      } finally {
        setBookingToCancel(null);
      }
    }
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto w-full space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-5xl font-bold tracking-tight mb-2 text-ink">My Bookings</h1>
          <p className="text-xl serif-italic text-ink/50">Track the status of your facility reservation requests.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-card p-2 rounded-[2rem] border border-border w-fit shadow-premium">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500",
              filter === f 
                ? "bg-ink text-paper shadow-xl shadow-ink/20" 
                : "text-ink/30 hover:text-ink hover:bg-surface"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-6">
        {isLoading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-card rounded-3xl border border-border animate-pulse" />
          ))
        ) : filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <div 
              key={booking.id}
              className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex items-stretch"
            >
              {/* Status Accent Bar */}
              <div className={cn(
                "w-1.5 shrink-0",
                booking.status === 'APPROVED' ? "bg-green-500" :
                booking.status === 'REJECTED' ? "bg-red-500" :
                booking.status === 'CANCELLED' ? "bg-slate-400" : "bg-orange-500"
              )} />

              <div className="p-6 md:p-8 flex-1 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center text-ink/20 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-500 shrink-0">
                    <Calendar size={24} />
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-ink tracking-tight">
                        {booking.resourceName || 'Facility'}
                      </h3>
                      <span className={cn(
                        "px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border",
                        getStatusStyles(booking.status)
                      )}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-ink/40">
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} className="text-accent/40" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-ink/20" />
                        <span>{booking.timeSlot}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-ink/20" />
                        <span className="text-accent font-bold text-[10px]">{booking.userCampusId || 'NO ID'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 max-w-md hidden xl:block">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-ink/20 mb-1">Purpose</p>
                  <p className="text-xs text-ink/60 line-clamp-2 italic">"{booking.purpose || 'No description provided.'}"</p>
                </div>

                <div className="flex items-center gap-4">
                  {booking.rejectionReason && (
                    <div className="px-4 py-2 bg-red-500/5 rounded-xl border border-red-500/10 max-w-[200px]">
                      <p className="text-[8px] font-bold uppercase tracking-widest text-red-400">Rejected</p>
                      <p className="text-[10px] text-red-500 truncate font-medium">{booking.rejectionReason}</p>
                    </div>
                  )}

                  {(booking.status === 'PENDING' || booking.status === 'APPROVED') && (
                    <button 
                      onClick={() => handleCancelClick(booking.id)}
                      className="px-6 py-3 bg-red-500/5 hover:bg-red-500 text-red-500 hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border border-red-500/10"
                    >
                      Cancel
                    </button>
                  )}
                  
                  <div className="p-2 text-ink/10">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-32 text-center bg-card rounded-[4rem] border border-border shadow-inner">
            <div className="w-24 h-24 bg-surface rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-black/5 ring-1 ring-border">
              <Calendar className="text-ink/10" size={48} />
            </div>
            <h3 className="text-3xl font-bold text-ink mb-3 uppercase tracking-tight">No Bookings Found</h3>
            <p className="text-xl serif-italic text-ink/30 max-w-md mx-auto">You haven't made any facility requests yet.</p>
            <button 
              onClick={() => window.location.href = '/bookings'}
              className="mt-10 px-8 py-4 bg-ink text-paper rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-accent transition-all duration-500 shadow-xl shadow-ink/20"
            >
              Book a Facility
            </button>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmCancel}
        title="Cancel Booking?"
        message="Please provide a reason for cancelling this booking. This will help administrators manage campus resources more effectively."
        hasInput={true}
        inputPlaceholder="e.g. Event postponed, found better venue..."
        confirmText="Cancel Booking"
      />
    </div>
  );
};
