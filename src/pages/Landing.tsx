import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ShieldCheck, Zap, Droplets, PieChart, ArrowRight, Globe, BarChart3, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { PublicNav } from "../components/Navigation";

export default function LandingPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem('mock_session');
    setIsAuthenticated(!!session);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] size-[600px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] size-[600px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <PublicNav />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-emerald-400">Gen-II Grid Intelligence Active</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white">
                ELIMINATE <br />
                <span className="text-zinc-600">GRID WASTE</span>.
              </h2>
              <p className="text-xl text-zinc-400 leading-relaxed max-w-lg">
                The world's most advanced resource orchestration engine. Predict, balance, and optimize energy and water consumption with algorithmic precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to={isAuthenticated ? "/dashboard" : "/auth"}>
                  <Button className="h-14 px-8 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl flex items-center gap-3 shadow-xl shadow-emerald-900/20 group">
                    {isAuthenticated ? 'Enter Console' : 'Initialize Terminal'} <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to={isAuthenticated ? "/dashboard" : "/auth"}>
                  <Button variant="outline" className="h-14 px-8 border-zinc-800 bg-transparent hover:bg-zinc-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl">
                    View Network Map
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-8 opacity-40 grayscale">
                 <div className="flex items-center gap-2">
                   <Globe className="size-5" />
                   <span className="text-xs font-mono font-bold uppercase tracking-widest">Global Nodes</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <BarChart3 className="size-5" />
                   <span className="text-xs font-mono font-bold uppercase tracking-widest">Realtime Audit</span>
                 </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 p-1 rounded-[40px] bg-gradient-to-br from-emerald-500/20 via-zinc-800 to-zinc-950 border border-white/10 shadow-2xl overflow-hidden aspect-video group">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
                  alt="Interface Dashboard" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                
                {/* Floating UI HUD elements */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-10 left-10 p-4 bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-700/50 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="size-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono text-emerald-400">NODE_01: SYNCING</span>
                  </div>
                </motion.div>
                
                <motion.div 
                   animate={{ y: [0, 10, 0] }}
                   transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                   className="absolute bottom-10 right-10 p-6 bg-emerald-600 rounded-3xl shadow-2xl overflow-hidden"
                >
                  <div className="relative z-10">
                    <p className="text-[10px] font-black tracking-widest uppercase mb-1 opacity-50">Efficiency</p>
                    <p className="text-3xl font-black">94.8%</p>
                  </div>
                  <div className="absolute -right-4 -bottom-4 size-20 bg-white/10 rounded-full blur-xl" />
                </motion.div>
              </div>
              
              {/* Decorative rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[120%] border border-emerald-500/10 rounded-full pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[140%] border border-blue-500/10 rounded-full pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl mb-20">
            <p className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em] mb-4">Capabilities</p>
            <h3 className="text-4xl font-bold tracking-tight text-white mb-6">Designed for the Next-Generation Grid.</h3>
            <p className="text-zinc-500 leading-relaxed">Integrated intelligence that bridges the gap between raw telemetry and actionable optimization vectors.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Zap, 
                title: "Energy Orchestration", 
                desc: "Predictive load balancing that shifts heavy consumption to low-demand windows automatically.",
                image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800"
              },
              { 
                icon: Droplets, 
                title: "Water Preservation", 
                desc: "Detect pressure shifts and flow anomalies across entire municipal node clusters in real-time.",
                image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800"
              },
              { 
                icon: PieChart, 
                title: "Cost Attribution", 
                desc: "Granular departmental billing and cost-center allocation based on actual node telemetry.",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
              },
              { 
                icon: ShieldCheck, 
                title: "Security Protocols", 
                desc: "Military-grade encryption across all telemetry shards ensures grid integrity and non-repudiation.",
                image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
              },
              { 
                icon: BarChart3, 
                title: "Algorithmic Audit", 
                desc: "Machine learning models specifically tuned for municipal utility pattern recognition and forecasting.",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600"
              },
              { 
                icon: Globe, 
                title: "Edge Deployment", 
                desc: "Distributed processing allows for optimization decisions to be made at the individual sub-meter level.",
                image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600"
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-1 rounded-[32px] bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-900/60 transition-all group overflow-hidden"
              >
                <div className="h-[250px] overflow-hidden mb-6 rounded-[28px]">
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-7 pb-8 pt-2">
                  <div className="p-3 rounded-2xl bg-zinc-950 w-fit mb-6 border border-zinc-800 group-hover:border-emerald-500/50 transition-colors">
                    <feature.icon className="size-5 text-emerald-500" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3 tracking-tight">{feature.title}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Chat Demo Section */}
      <section className="py-24 border-y border-white/[0.05] bg-zinc-900/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <p className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em]">Neural Interface</p>
              <h3 className="text-4xl font-bold tracking-tight text-white">Interact with your Infrastructure.</h3>
              <p className="text-zinc-500 leading-relaxed max-w-lg text-lg">
                Our AI companion parses millions of telemetry points to give you human-readable answers. Optimization is just one conversation away.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {[
                  'How much energy did I save today?',
                  'Show my water usage trend',
                  'What are my peak hours?',
                  'How can I reduce my electricity bill?',
                  'Give me cost saving suggestions'
                ].map((q, i) => (
                  <Button 
                    key={i} 
                    variant="outline" 
                    className="text-[10px] font-mono border-zinc-800 hover:border-emerald-500 text-zinc-500 hover:text-emerald-500 uppercase tracking-widest h-9 px-4 rounded-full transition-all"
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-8 shadow-2xl relative z-10 aspect-square flex flex-col">
                <div className="flex items-center gap-3 border-b border-zinc-900 pb-6 mb-6">
                  <div className="size-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                    <Zap className="size-5 text-emerald-500 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white tracking-tight">Grid Assistant</p>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase">Status: Core Online</p>
                  </div>
                </div>
                
                <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="flex justify-end">
                    <div className="bg-zinc-900/50 p-4 rounded-2xl rounded-tr-none border border-zinc-800 max-w-[80%]">
                      <p className="text-sm text-zinc-300 leading-relaxed font-medium">Show me today's savings breakdown across the industrial node sharding.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="size-8 rounded-xl bg-emerald-500/10 flex-shrink-0 border border-emerald-500/20 flex items-center justify-center">
                      <Zap className="size-4 text-emerald-500" />
                    </div>
                    <div className="bg-emerald-500/[0.03] p-4 rounded-2xl rounded-tl-none border border-emerald-500/10 max-w-[80%]">
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        Analyzing Node-77... <br/><br/>
                        Total savings today: <span className="text-emerald-500 font-bold">$1,248.50</span>. <br/>
                        Largest contributor: <span className="text-white">HVAC Load Shifting</span> at 14.2% optimization score.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 relative">
                   <div className="h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center px-6 text-zinc-600 text-sm font-mono tracking-widest">
                     WAITING FOR INPUT...
                   </div>
                   <div className="absolute right-3 top-1/2 -translate-y-1/2">
                     <div className="size-8 rounded-lg bg-emerald-600/20 flex items-center justify-center border border-emerald-600/30">
                       <ArrowRight className="size-4 text-emerald-600" />
                     </div>
                   </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[120%] border border-emerald-500/5 rounded-full pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-24 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Nodes Connected", value: "422k+" },
              { label: "Energy Saved", value: "12.4 GW" },
              { label: "Reduction in Waste", value: "31%" },
              { label: "System Uptime", value: "99.99%" },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl font-black text-white tracking-tighter">{stat.value}</p>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative p-12 md:p-24 rounded-[48px] bg-emerald-600 overflow-hidden text-center shadow-2xl shadow-emerald-900/30">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10 space-y-8">
              <h3 className="text-4xl md:text-6xl font-black text-white leading-none tracking-tighter">
                READY TO OPTIMIZE <br /> YOUR INFRASTRUCTURE?
              </h3>
              <p className="text-emerald-100 text-lg max-w-xl mx-auto opacity-80 leading-relaxed">
                Join the network of municipalities and industrial complexes already running on GridOptimizer. Deployment takes less than 24 hours.
              </p>
              <Link to={isAuthenticated ? "/dashboard" : "/auth"}>
                <Button className="h-16 px-12 bg-white text-emerald-700 hover:bg-emerald-50 text-base font-black uppercase tracking-widest rounded-2xl shadow-xl">
                  {isAuthenticated ? 'Return to Dashboard' : 'Get Access Now'}
                </Button>
              </Link>
            </div>
            {/* Background decorative spheres */}
            <div className="absolute -top-10 -left-10 size-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 size-40 bg-zinc-950/20 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-xl font-light tracking-tight text-white mb-2">
              Grid<span className="font-black text-emerald-500">Optimizer</span>
            </h1>
            <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest mb-6">© 2026 AX-7700 Systems. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4">
              <Link to="/privacy" className="text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-widest">Privacy Policy</Link>
              <Link to="/terms" className="text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-widest">Terms of Service</Link>
              <Link to="/faq" className="text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-widest">FAQ</Link>
              <Link to="/pricing" className="text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-widest">Pricing</Link>
              <Link to="/contact" className="text-[10px] font-mono text-zinc-500 hover:text-white uppercase tracking-widest">Contact</Link>
            </div>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Globe className="size-5" /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><ShieldCheck className="size-5" /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Zap className="size-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
