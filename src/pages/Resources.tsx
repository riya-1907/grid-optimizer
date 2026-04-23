import { motion } from "motion/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Zap, Droplets, ArrowRight, Activity } from "lucide-react";

export default function ResourcesPage() {
  const flows = [
    { source: "Main Grid", target: "HVAC System", amount: "450 kW", type: "energy", status: "optimal" },
    { source: "Aux Battery", target: "Server Room", amount: "120 kW", type: "energy", status: "desync" },
    { source: "Municipal Supply", target: "Cooling Tower", amount: "850 GPM", type: "water", status: "optimal" },
    { source: "Greywater Tank", target: "Irrigation", amount: "40 GPM", type: "water", status: "low-pressure" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-8 lg:p-12 space-y-12 max-w-[1400px] mx-auto w-full"
    >
      <div className="space-y-2">
        <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          Resource <span className="text-white/20">Flow</span>
        </h2>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Real-time distribution and node routing paths</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {flows.map((flow, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-zinc-900/40 border-zinc-800 p-6 rounded-3xl border hover:bg-zinc-900/60 transition-all group">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-3 rounded-2xl ${flow.type === 'energy' ? 'bg-emerald-500/10' : 'bg-blue-500/10'}`}>
                    {flow.type === 'energy' ? <Zap className="size-5 text-emerald-500" /> : <Droplets className="size-5 text-blue-400" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{flow.source}</p>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest leading-none">Source Node</p>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-4 text-zinc-700">
                    <div className="h-px w-12 bg-zinc-800" />
                    <ArrowRight className="size-4 animate-pulse text-zinc-500" />
                    <div className="h-px w-12 bg-zinc-800" />
                  </div>
                  <span className="text-xs font-mono font-bold text-zinc-300 bg-zinc-800/50 px-3 py-1 rounded-full border border-zinc-700/50">
                    {flow.amount}
                  </span>
                </div>

                <div className="flex items-center gap-4 flex-1 justify-end">
                   <div className="text-right">
                    <p className="text-sm font-bold text-white">{flow.target}</p>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest leading-none">Terminal Node</p>
                  </div>
                  <div className="p-3 bg-zinc-950 rounded-2xl border border-zinc-900 group-hover:border-zinc-700 transition-colors">
                    <Activity className={`size-5 ${flow.status === 'optimal' ? 'text-emerald-500' : 'text-amber-500'}`} />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
