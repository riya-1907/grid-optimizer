import { motion } from "motion/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { PieChart as PieIcon, Calculator, ChevronRight, Layers } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

const DATA = [
  { name: 'HVAC', value: 45, color: '#10b981' },
  { name: 'Lighting', value: 15, color: '#60a5fa' },
  { name: 'Pumps', value: 20, color: '#8b5cf6' },
  { name: 'Servers', value: 10, color: '#f59e0b' },
  { name: 'Others', value: 10, color: '#3f3f46' },
];

export default function AllocationsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 space-y-12 max-w-[1400px] mx-auto w-full"
    >
      <div className="space-y-2">
        <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          Resource <span className="text-white/20">Allocations</span>
        </h2>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Budgetary consumption and system-wide load balancing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl border">
          <CardHeader className="p-0 mb-8 flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold text-white">Load Distribution</CardTitle>
            <Layers className="size-5 text-zinc-500" />
          </CardHeader>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "12px", color: "white" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {DATA.map(item => (
              <div key={item.name} className="flex items-center gap-3 p-3 bg-zinc-950 rounded-xl border border-zinc-900">
                <div className="size-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-zinc-400 font-medium">{item.name}</span>
                <span className="text-xs text-white font-bold ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-8">
           <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl border h-fit">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                <Calculator className="size-5 text-emerald-500" />
              </div>
              <p className="text-xl font-bold text-white">Efficiency Calculator</p>
            </div>
            <p className="text-zinc-500 text-sm mb-6 leading-relaxed">Calculate projected savings based on resource shifting and peak-load modulation.</p>
            <button className="w-full py-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-xs font-mono font-bold uppercase tracking-widest text-emerald-500 hover:bg-zinc-900 transition-all flex items-center justify-center gap-2 group">
              Initialize Prediction Model <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Card>

          <Card className="bg-emerald-600 border-none p-8 rounded-3xl h-fit overflow-hidden relative shadow-2xl shadow-emerald-500/20">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <PieIcon className="size-32" />
            </div>
            <p className="text-emerald-200 text-[10px] font-mono font-bold uppercase tracking-widest mb-2 relative z-10">Optimized Target</p>
            <p className="text-4xl font-black text-white mb-4 relative z-10">$4,250.00</p>
            <p className="text-emerald-100/60 text-xs leading-relaxed relative z-10">Projected monthly savings if current allocations maintain algorithmic balance across all sectors.</p>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
