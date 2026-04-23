import { motion } from "motion/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldCheck, HardDrive, Cpu, Wifi, AlertTriangle } from "lucide-react";

export default function StatusPage() {
  const nodes = [
    { name: "Node_Main_01", status: "online", load: "12%", latency: "2ms", temp: "38°C" },
    { name: "Node_Aux_A", status: "online", load: "45%", latency: "14ms", temp: "42°C" },
    { name: "Node_Aux_B", status: "warning", load: "88%", latency: "42ms", temp: "56°C" },
    { name: "Node_Comm_Link", status: "online", load: "4%", latency: "1ms", temp: "32°C" },
    { name: "Telemetry_Shard_3", status: "online", load: "22%", latency: "8ms", temp: "40°C" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-8 lg:p-12 space-y-12 max-w-[1400px] mx-auto w-full"
    >
      <div className="space-y-2">
        <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          Grid <span className="text-white/20">Status</span>
        </h2>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Global node health and core infrastructure integrity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: "Active Nodes", value: "42", icon: HardDrive, color: "emerald-500" },
          { label: "Core Processing", value: "14.2 Gflops", icon: Cpu, color: "blue-400" },
          { label: "Sync Latency", value: "4ms", icon: Wifi, color: "purple-500" },
          { label: "Threat Index", value: "Minimal", icon: ShieldCheck, color: "emerald-500" },
        ].map((stat, idx) => (
          <Card key={stat.label} className="bg-zinc-900/40 border-zinc-800 p-6 rounded-3xl border">
            <div className="flex items-center gap-4">
              <div className={`p-3 bg-${stat.color}/10 rounded-2xl border border-${stat.color}/20`}>
                <stat.icon className={`size-4 text-${stat.color}`} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">{stat.label}</p>
                <p className="text-xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-zinc-900/40 border-zinc-800 rounded-3xl border overflow-hidden">
        <div className="p-8 border-b border-zinc-800">
          <CardTitle className="text-xl font-bold text-white">Infrastructure Map</CardTitle>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/50">
                {["Node Identifier", "Status", "Load", "Latency", "Thermals"].map(header => (
                  <th key={header} className="px-8 py-5 text-[10px] font-mono font-bold text-zinc-600 uppercase tracking-widest">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {nodes.map((node) => (
                <tr key={node.name} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                    <span className="text-sm font-bold text-zinc-200 font-mono">{node.name}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`size-1.5 rounded-full ${node.status === 'online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`} />
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${node.status === 'online' ? 'text-zinc-400' : 'text-amber-500'}`}>{node.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="w-24 bg-zinc-800 h-1 rounded-full overflow-hidden">
                        <div className={`h-full ${parseInt(node.load) > 80 ? 'bg-amber-500' : 'bg-zinc-100'}`} style={{ width: node.load }} />
                     </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs text-zinc-500 font-mono">{node.latency}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs text-zinc-500 font-mono">{node.temp}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}
