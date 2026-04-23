import { motion } from "motion/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Settings as SettingsIcon, Bell, Shield, User, Database, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const settingsGroups = [
    { 
      title: "System Preferences", 
      icon: SettingsIcon,
      items: ["Diagnostic Level", "Telemetry Interval", "API Sharding"]
    },
    { 
      title: "Security & Auth", 
      icon: Shield,
      items: ["Grid Encryption", "Node Authorization", "Access Logs"]
    },
    { 
      title: "Global Sync", 
      icon: Globe,
      items: ["Multi-region Shading", "Drift Correction", "Cloud Buffering"]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 lg:p-12 space-y-12 max-w-[1200px] mx-auto w-full"
    >
      <div className="space-y-2">
        <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
          System <span className="text-white/20">Config</span>
        </h2>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Global control parameters and node management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {settingsGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-zinc-900/40 border-zinc-800 p-8 rounded-3xl border hover:bg-zinc-900/60 transition-all hover:border-emerald-500/30">
              <CardHeader className="p-0 mb-6 flex-row items-center gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <group.icon className="size-5 text-emerald-500" />
                </div>
                <CardTitle className="text-xl font-bold text-zinc-100">{group.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-4">
                {group.items.map(item => (
                  <div key={item} className="flex justify-between items-center p-3 rounded-xl bg-zinc-950/50 border border-zinc-900">
                    <span className="text-sm text-zinc-400 font-medium">{item}</span>
                    <Button variant="ghost" size="sm" className="text-[10px] font-mono text-emerald-500 uppercase font-bold tracking-widest hover:bg-emerald-500/10">Configure</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="pt-8 border-t border-zinc-900 flex justify-end gap-4">
        <Button variant="outline" className="rounded-xl border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-white">Discard Changes</Button>
        <Button className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-8">Save Master Config</Button>
      </div>
    </motion.div>
  );
}
