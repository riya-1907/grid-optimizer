import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "sonner";
import { useState } from "react";
import { PublicNav } from "../components/Navigation";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Transmission Received", {
        description: "Your signal has been captured. Our team will decrypt and respond shortly."
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 overflow-x-hidden pt-20">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] size-[600px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] size-[600px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <PublicNav />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em] mb-4">Signal Terminal</p>
          <h1 className="text-5xl font-black tracking-tighter text-white mb-6">Contact the Core.</h1>
          <p className="text-zinc-500 text-lg leading-relaxed">
            Need technical support or enterprise integration details? Reach out to our 
            distributed support network.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-16">
          {/* Contact Details */}
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
             className="md:col-span-5 space-y-12"
          >
            <div className="space-y-8">
              {[
                { icon: Mail, label: "Neural Inbox", value: "core@gridoptimize.io", sub: "24h Response Target" },
                { icon: Phone, label: "Direct Uplink", value: "+1 (888) GRID-OPS", sub: "Mon - Fri, 09:00 - 18:00 EST" },
                { icon: MapPin, label: "Command Center", value: "776 Vector Drive, Shard 4", sub: "San Francisco, CA 94105" },
                { icon: Globe, label: "Global Presence", value: "Nodes in 12 Zones", sub: "Distributed Infrastructure" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="size-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
                    <item.icon className="size-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 mb-1">{item.label}</p>
                    <p className="text-white font-bold tracking-tight">{item.value}</p>
                    <p className="text-xs text-zinc-500 font-medium mt-1">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-[32px] bg-emerald-600/5 border border-emerald-500/10">
              <h4 className="text-emerald-500 font-bold mb-2">Technical Status</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                All communications are end-to-end encrypted across our private 
                telemetry network.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.3 }}
             className="md:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900/30 p-10 rounded-[40px] border border-zinc-800 backdrop-blur-sm">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">Node Operator Name</Label>
                  <Input 
                    id="name" 
                    placeholder="Enter your name" 
                    required 
                    className="bg-zinc-950 border-zinc-800 h-12 rounded-xl focus:border-emerald-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">Return Address (Email)</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="op@network.com" 
                    required 
                    className="bg-zinc-950 border-zinc-800 h-12 rounded-xl focus:border-emerald-500/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">Inquiry Subject</Label>
                <Input 
                  id="subject" 
                  placeholder="Departmental Allocation" 
                  required 
                  className="bg-zinc-950 border-zinc-800 h-12 rounded-xl focus:border-emerald-500/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">Signal Content (Message)</Label>
                <Textarea 
                  id="message" 
                  placeholder="Describe your optimization needs..." 
                  required 
                  className="bg-zinc-950 border-zinc-800 min-h-[160px] rounded-2xl focus:border-emerald-500/50 resize-none py-4"
                />
              </div>

              <Button 
                disabled={loading}
                className="w-full h-14 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl group transition-all"
              >
                {loading ? "Transmitting..." : "Send Signal Packet"}
                {!loading && <Send className="ml-3 size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
