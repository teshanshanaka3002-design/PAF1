import React from 'react';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone,
  ExternalLink,
  Shield,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export const Footer: React.FC = () => {
  const { user } = useAuth();
  const currentYear = new Date().getFullYear();

  const isAdmin = user?.role === 'ADMIN';
  const isTech = user?.role === 'TECHNICIAN';

  const footerSections = [
    {
      title: isAdmin ? "Admin Management" : isTech ? "Tech Services" : "Campus Services",
      links: isAdmin ? [
        { label: "Admin Console", href: "/admin/overview" },
        { label: "Resource Management", href: "/admin/resources" },
        { label: "Booking Management", href: "/admin/bookings" },
        { label: "Notices", href: "/admin/notices" }
      ] : isTech ? [
        { label: "Tech Console", href: "/technician/overview" },
        { label: "Task Inbox", href: "/technician/tickets" },
        { label: "Support Tickets", href: "/tickets" },
        { label: "Notifications", href: "/notifications" }
      ] : [
        { label: "Facility Booking", href: "/bookings" },
        { label: "Support Tickets", href: "/tickets" },
        { label: "Notifications", href: "/notifications" },
        { label: "My Bookings", href: "/my-bookings" }
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "#", icon: <HelpCircle size={14} /> },
        { label: "Contact Us", href: "#", icon: <MessageSquare size={14} /> },
        { label: "Community", href: "#", icon: <ExternalLink size={14} /> }
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#", icon: <Shield size={14} /> },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-[#0A0A0B] border-t border-white/5 mt-auto text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="font-bold text-2xl text-white tracking-tight">Course Hub</span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Smart Campus Operations</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Empowering students and faculty with seamless resource management and campus-wide support services.
            </p>
            <div className="flex items-center gap-4">
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-accent hover:bg-accent/10 transition-colors"
              >
                <Twitter size={18} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-accent hover:bg-accent/10 transition-colors"
              >
                <Github size={18} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-accent hover:bg-accent/10 transition-colors"
              >
                <Linkedin size={18} />
              </motion.a>
            </div>
          </div>

          {/* Link Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-6">
              <h4 className="text-sm font-bold text-white uppercase tracking-widest">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="text-[13px] text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                    >
                      {link.icon && <span className="opacity-60 group-hover:opacity-100 transition-opacity">{link.icon}</span>}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center md:justify-start gap-8 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-accent" />
              <span>University Main Campus</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-accent" />
              <span>+94 11 234 5678</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-accent" />
              <span>it-support@campus.hub</span>
            </div>
          </div>
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            &copy; {currentYear} Course Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
