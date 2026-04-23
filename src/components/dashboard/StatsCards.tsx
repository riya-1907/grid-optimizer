import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Zap, Droplets, ArrowUpRight } from "lucide-react";
import { motion, useSpring, useTransform, animate } from "motion/react";

interface StatsCardsProps {
  usageData: any[];
  totalSavings: number;
  monthlySavings: number;
}

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 2,
      onUpdate: (latest) => setDisplayValue(latest),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString(undefined, { maximumFractionDigits: (value % 1 === 0 ? 0 : 1) })}
      {suffix}
    </span>
  );
}

export function StatsCards({ usageData, totalSavings, monthlySavings }: StatsCardsProps) {
  const stats = [
    {
      label: "Energy Load",
      value: usageData[usageData.length - 1]?.energy || 0,
      unit: "kWh Current Usage",
      icon: Zap,
      color: "emerald-500",
      progress: 72,
    },
    {
      label: "Water Flow",
      value: usageData[usageData.length - 1]?.water || 0,
      unit: "Gallons / Hour",
      icon: Droplets,
      color: "blue-400",
      progress: 45,
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <Card className="group bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl h-full flex flex-col justify-center border transition-all hover:bg-zinc-900/60 hover:border-zinc-700 shadow-xl shadow-black/20 hover:shadow-emerald-500/5">
            <span className={`text-xs font-mono font-bold text-${stat.color} uppercase mb-3 tracking-[0.15em]`}>{stat.label}</span>
            <div className="flex items-baseline gap-2">
              <div className="text-5xl font-bold tracking-tighter text-zinc-100">
                <Counter value={stat.value} />
              </div>
            </div>
            <span className="text-zinc-500 text-sm mt-1.5 font-medium">{stat.unit}</span>
            <div className="w-full bg-zinc-800 h-1.5 mt-6 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${stat.progress}%` }}
                 transition={{ duration: 1.5, delay: 0.5 }}
                 className={`bg-${stat.color} h-full`} 
               />
            </div>
          </Card>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        whileHover={{ y: -5, scale: 1.02 }}
      >
        <Card className="bg-emerald-500/10 border-emerald-500/20 p-8 rounded-3xl h-full flex flex-col justify-center items-center text-center border shadow-xl shadow-emerald-950/10 hover:shadow-emerald-500/20 transition-all">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase mb-3 tracking-[0.15em]">Efficiency Score</span>
          <div className="text-7xl font-black tracking-tighter text-emerald-500 leading-none">
            <Counter value={94} suffix="%" />
          </div>
          <p className="text-[10px] text-emerald-400/50 uppercase tracking-[0.25em] mt-4 font-bold">Optimum Range</p>
        </Card>
      </motion.div>

       <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        whileHover={{ y: -5, scale: 1.02 }}
      >
        <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl h-full flex flex-col justify-center border hover:bg-zinc-900/60 hover:border-zinc-700 shadow-xl shadow-black/20 transition-all">
            <span className="text-xs font-mono font-bold text-zinc-400 uppercase mb-3 tracking-[0.15em]">Optimized Delta</span>
            <div className="text-5xl font-bold tracking-tighter text-zinc-100">
              <Counter value={totalSavings} prefix="$" />
            </div>
            <span className="text-zinc-500 text-sm mt-1.5 font-medium">Monthly Cumulative Savings</span>
            <div className="flex items-center gap-1.5 mt-6 text-emerald-500 font-mono text-xs font-bold bg-emerald-500/10 w-fit px-2 py-0.5 rounded">
              <ArrowUpRight className="size-3" /> +14.8% Performance
            </div>
        </Card>
      </motion.div>
    </div>
  );
}
