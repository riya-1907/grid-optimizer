import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";
import { motion, AnimatePresence } from "motion/react";

export function UsageChart({ data }: { data: any[] }) {
  const [activeTab, setActiveTab] = useState<'energy' | 'water' | 'cost'>('energy');

  const chartColor = {
    energy: "#10b981",
    water: "#60a5fa",
    cost: "#fbbf24"
  }[activeTab];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden shadow-black/40 h-full hover:bg-zinc-900/60 transition-all hover:border-zinc-700">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none">
          <div className="size-96 rounded-full border border-zinc-100" />
        </div>

        <CardHeader className="flex-col md:flex-row md:items-center justify-between pb-12 pt-0 px-0 gap-6">
          <div className="space-y-1.5">
            <CardTitle className="text-2xl font-semibold tracking-tight text-zinc-100">
              Consumption Pattern Analysis
            </CardTitle>
            <CardDescription className="text-zinc-500 font-mono text-xs uppercase tracking-[0.2em] font-bold"> Real-time data stream from 422 sensors</CardDescription>
          </div>
          
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800/50 self-start md:self-center">
            {(['energy', 'water', 'cost'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold transition-all ${
                  activeTab === tab 
                    ? 'bg-zinc-800 text-zinc-100 shadow-lg' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartColor} stopOpacity={0.15}/>
                    <stop offset="100%" stopColor={chartColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={(val) => format(new Date(val), "HH:mm")}
                  stroke="#52525b"
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                  axisLine={false}
                  tickLine={false}
                  dy={15}
                />
                <YAxis 
                  stroke="#52525b"
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                  axisLine={false}
                  tickLine={false}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "12px", color: "#f4f4f5" }}
                  labelStyle={{ color: "#71717a", display: "block", marginBottom: "8px", fontSize: "10px", textTransform: "uppercase", fontWeight: "bold" }}
                  cursor={{ stroke: "#3f3f46", strokeWidth: 1 }}
                />
                <Area 
                  type="monotone" 
                  dataKey={activeTab === 'cost' ? 'energy' : activeTab} // Mocking cost with energy for now
                  stroke={chartColor} 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#colorActive)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
