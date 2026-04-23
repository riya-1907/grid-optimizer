import { motion } from "motion/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, BarChart3, Target, Calendar } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const DATA = [
  { month: 'Jan', efficiency: 88, projected: 90 },
  { month: 'Feb', efficiency: 92, projected: 91 },
  { month: 'Mar', efficiency: 85, projected: 89 },
  { month: 'Apr', efficiency: 94, projected: 93 },
  { month: 'May', efficiency: 90, projected: 92 },
  { month: 'Jun', efficiency: 96, projected: 94 },
];

export default function AnalyticsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 space-y-12 max-w-[1400px] mx-auto w-full"
    >
      <div className="space-y-2">
        <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          Performance <span className="text-white/20">Analytics</span>
        </h2>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Predictive modeling and historical efficiency audits</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "Predictive Accuracy", value: "98.2%", icon: Target, color: "emerald-500" },
          { label: "Historical Growth", value: "+12.4%", icon: TrendingUp, color: "blue-400" },
          { label: "Cycle Efficiency", value: "94.0%", icon: BarChart3, color: "purple-400" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl border shadow-xl hover:bg-zinc-900/60 transition-all">
              <div className={`p-3 bg-${stat.color}/10 w-fit rounded-2xl mb-4 border border-${stat.color}/20`}>
                <stat.icon className={`size-5 text-${stat.color}`} />
              </div>
              <p className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl border">
        <CardHeader className="p-0 mb-8 space-y-1">
          <CardTitle className="text-xl font-bold text-white">Efficiency Forecast</CardTitle>
          <p className="text-zinc-500 text-sm">Comparison between actual efficiency and algorithmic projections</p>
        </CardHeader>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="month" stroke="#52525b" fontSize={10} fontFamily="JetBrains Mono" axisLine={false} tickLine={false} />
              <YAxis stroke="#52525b" fontSize={10} fontFamily="JetBrains Mono" axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "12px" }}
                itemStyle={{ fontSize: "12px", fontFamily: "Inter" }}
              />
              <Bar dataKey="efficiency" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="projected" fill="#3f3f46" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  );
}
