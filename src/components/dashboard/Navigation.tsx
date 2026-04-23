import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Search, RefreshCcw, User, LayoutDashboard, Settings, Activity, Zap, Droplets, PieChart, ShieldCheck, LogOut, Sliders, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";

export function Header({ suggestionCount, lastUpdated, onRefresh }: { suggestionCount: number; lastUpdated: Date; onRefresh: () => void }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('mock_session');
    setShowProfile(false);
    navigate('/auth');
  };

  const notifications = [
    { id: 1, title: "Efficiency Alert", text: "HVAC Zone A optimized.", time: "2m ago" },
    { id: 2, title: "Peak Pricing", text: "Grid entering high-cost phase.", time: "15m ago" },
    { id: 3, title: "System Sync", text: "Node telemetry updated.", time: "1h ago" },
  ];

  return (
    <header className="flex h-20 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-8 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link to="/dashboard">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="size-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-medium">System Operational</span>
            </div>
            <h1 className="text-3xl font-light tracking-tight text-zinc-100">Grid<span className="font-bold text-emerald-500">Optimizer</span></h1>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right hidden sm:block">
          <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-0.5">Last Analysis Cycle</p>
          <p className="text-sm font-medium text-zinc-300">{format(lastUpdated, "HH:mm:ss")} <span className="text-zinc-600 italic text-xs ml-1 font-normal">GMT-5</span></p>
        </div>
        <div className="h-8 w-px bg-zinc-800 mx-2" />
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onRefresh} className="text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all">
            <RefreshCcw className="size-4" />
          </Button>
          
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              className={`text-zinc-500 hover:text-white hover:bg-white/5 transition-colors ${showNotifications ? 'bg-white/5 text-emerald-400' : ''}`}
            >
              <Bell className="size-4" />
            </Button>
            {suggestionCount > 0 && (
               <span className="absolute top-2 right-2 size-2 bg-emerald-500 rounded-full ring-2 ring-zinc-950 shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
            )}
            
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-80 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-4 z-50 overflow-hidden"
                >
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Recent Alerts</p>
                  <div className="space-y-3">
                    {notifications.map(n => (
                      <div key={n.id} className="p-3 bg-zinc-950/50 rounded-xl hover:bg-zinc-950 transition-colors border border-zinc-800/50">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-zinc-200">{n.title}</span>
                          <span className="text-[9px] font-mono text-zinc-600">{n.time}</span>
                        </div>
                        <p className="text-[10px] text-zinc-500">{n.text}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-4 text-[10px] uppercase font-bold tracking-widest text-emerald-500 hover:bg-emerald-500/5">Clear All Notifications</Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              className={`text-zinc-500 hover:text-white hover:bg-white/5 transition-colors ${showProfile ? 'bg-white/5 text-emerald-400' : ''}`}
            >
              <User className="size-4" />
            </Button>
            
            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-56 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
                >
                  <div className="p-3 mb-2 border-b border-zinc-800">
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Authenticated As</p>
                    <p className="text-sm font-semibold text-zinc-200">Admin User</p>
                  </div>
                  <div className="space-y-1">
                    <Link to="/profile" className="flex items-center gap-3 w-full px-3 py-2 text-xs text-zinc-400 hover:text-zinc-100 hover:bg-white/5 rounded-xl transition-colors">
                      <UserCircle className="size-4" /> Profile
                    </Link>
                    <Link to="/settings" className="flex items-center gap-3 w-full px-3 py-2 text-xs text-zinc-400 hover:text-zinc-100 hover:bg-white/5 rounded-xl transition-colors">
                      <Sliders className="size-4" /> Settings
                    </Link>
                    <div className="h-px bg-zinc-800 my-1 mx-2" />
                    <button 
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded-xl transition-colors"
                    >
                      <LogOut className="size-4" /> Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Sidebar() {
  const location = useLocation();
  const navItems = [
    { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
    { icon: Activity, label: "Analytics", path: "/analytics" },
    { icon: Droplets, label: "Resource Flow", path: "/resources" },
    { icon: PieChart, label: "Allocations", path: "/allocations" },
    { icon: ShieldCheck, label: "Grid Status", path: "/status" },
    { icon: Settings, label: "Control Panel", path: "/settings" },
  ];

  return (
    <aside className="w-16 md:w-64 border-r border-zinc-800 bg-zinc-950 flex flex-col h-screen fixed left-0 top-0 pt-20 transition-all duration-300 z-40">
      <div className="flex-1 px-4 mt-6 space-y-1.5">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link key={item.label} to={item.path}>
              <Button
                variant={active ? "secondary" : "ghost"}
                className={`w-full justify-start gap-4 h-12 px-4 rounded-xl mb-1 ${active ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.02] transition-colors'}`}
              >
                <item.icon className="size-4 shrink-0" />
                <span className="hidden md:block font-medium tracking-tight">{item.label}</span>
              </Button>
            </Link>
          );
        })}
      </div>
      <div className="p-6 border-t border-zinc-900 mt-auto">
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl hidden md:block">
           <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Pro Analytics</p>
           <p className="text-xs text-zinc-500 mb-4 leading-relaxed">Predictive grid patterns are active.</p>
           <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs h-9 rounded-xl shadow-lg shadow-emerald-900/20 transition-all hover:scale-[1.02] active:scale-95">Upgrade Now</Button>
        </div>
      </div>
    </aside>
  );
}
