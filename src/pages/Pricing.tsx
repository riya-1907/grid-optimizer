import { motion } from "motion/react";
import { useState } from "react";
import { Check, Zap, Shield, Cpu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import { PublicNav } from "../components/Navigation";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "FREE",
      price: "0",
      desc: "For local node monitoring and basic infrastructure audit.",
      icon: Cpu,
      features: [
        "10 Active Shards",
        "Basic Telemetry Dashboard",
        "48h Data Retention",
        "Manual Refresh Mode",
        "Community Support",
      ],
      cta: "Initialize Node",
      popular: false
    },
    {
      name: "PRO",
      price: isYearly ? "199" : "249",
      desc: "Comprehensive optimization for smart buildings and large complexes.",
      icon: Zap,
      features: [
        "Unlimited Shards",
        "Algorithmic Load Shifting",
        "Real-time Water Anomalies",
        "30 Days Data Retention",
        "Email Support Shard",
        "Advanced Analytics Suite",
      ],
      cta: "Get Access",
      popular: true
    },
    {
      name: "ENTERPRISE",
      price: "CUSTOM",
      desc: "Full grid orchestration for municipalities and industrial clusters.",
      icon: Shield,
      features: [
        "Global Infrastructure Sharding",
        "Neural Grid Forecasting",
        "Dedicated Optimization Architect",
        "Infinite Data Retention",
        "SLA Guarantee Shard",
        "White-label Dashboard",
      ],
      cta: "Contact Ops",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-40 pb-24 relative overflow-hidden">
      <PublicNav />
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] right-0 size-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-0 size-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-6">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em]"
          >
            Resource Allocation
          </motion.p>
          <motion.h1 
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black tracking-tighter text-white"
          >
            Scalable Pricing.
          </motion.h1>
          <p className="text-zinc-500 text-lg leading-relaxed">
            Choose the optimization tier that fits your grid density. 
            Cancel or scale your sharding capacity anytime.
          </p>

          <div className="flex items-center justify-center gap-4 mt-12 bg-zinc-900/50 p-1 rounded-2xl border border-zinc-800 w-fit mx-auto">
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 text-[10px] font-mono font-bold uppercase tracking-widest rounded-xl transition-all ${!isYearly ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-500 hover:text-white'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 text-[10px] font-mono font-bold uppercase tracking-widest rounded-xl transition-all ${isYearly ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-500 hover:text-white'}`}
            >
              Yearly <span className="text-[8px] bg-emerald-500/20 text-emerald-500 px-1.5 py-0.5 rounded-full ml-1">SAVE 20%</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-10 rounded-[48px] border transition-all duration-500 group ${plan.popular ? 'bg-zinc-900/40 border-emerald-500 shadow-2xl shadow-emerald-500/10' : 'bg-zinc-900/20 border-zinc-800 hover:border-zinc-700'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1.5 bg-emerald-500 rounded-full text-[10px] font-mono font-black text-zinc-950 uppercase tracking-widest">
                  MOST POPULAR
                </div>
              )}
              
              <div className="size-14 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-10 group-hover:border-emerald-500/50 transition-colors">
                <plan.icon className="size-6 text-emerald-500" />
              </div>
              
              <div className="mb-10">
                <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-zinc-500 mb-2">{plan.name}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-white tracking-tighter">
                    {plan.price !== "CUSTOM" ? `$${plan.price}` : "CUSTOM"}
                  </span>
                  {plan.price !== "CUSTOM" && (
                    <span className="text-zinc-600 font-mono text-[10px] uppercase font-bold tracking-widest">/mo</span>
                  )}
                </div>
                <p className="text-zinc-500 text-sm mt-4 font-medium leading-relaxed">{plan.desc}</p>
              </div>
              
              <div className="space-y-4 mb-12">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="size-5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="size-3 text-emerald-500" />
                    </div>
                    <span className="text-sm text-zinc-400">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Link to={plan.name === 'ENTERPRISE' ? '/contact' : '/auth'}>
                <Button className={`w-full h-14 rounded-2xl font-black text-xs uppercase tracking-widest group flex items-center gap-2 ${plan.popular ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-500/20' : 'bg-transparent border border-zinc-800 hover:bg-zinc-900 text-white'}`}>
                  {plan.cta} <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
