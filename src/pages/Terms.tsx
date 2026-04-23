import { motion } from "motion/react";
import { PublicNav } from "../components/Navigation";

export default function TermsPage() {
  const terms = [
    {
      title: "1. Acceptance of Operational Parameters",
      content: "By initializing the GridOptimizer terminal, you agree to abide by these System Protocols. Unauthorized tampering with core telemetry shards is strictly prohibited."
    },
    {
      title: "2. Operator Responsibilities",
      content: "Node operators are responsible for maintaining the security of their access vectors. Sharing terminal credentials with unverified personnel may lead to instant identity revocation."
    },
    {
      title: "3. Service Availability",
      content: "While we aim for 99.99% grid uptime, system maintenance during low-load intervals may occur. We are not liable for deviations in telemetry accuracy during declared maintenance cycles."
    },
    {
      title: "4. Optimization Guarantees",
      content: "Savings forecasts are algorithmic projections based on historical pattern recognition. Actual optimization results may vary based on external grid factors beyond Core control."
    },
    {
      title: "5. Intellectual Property",
      content: "The algorithmic models, neural shard architecture, and visual interface are the exclusive property of AX-7700 Systems."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 pt-40 pb-24">
      <PublicNav />
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-16"
        >
          <p className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em]">Legal Protocols</p>
          <h1 className="text-6xl font-black tracking-tighter text-white">Terms of Service.</h1>
          <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest leading-loose">
            Last Updated: Shard Cycle 2026.04.23 | Ref: CORE-TERMS-001
          </p>
        </motion.div>

        <div className="space-y-12">
          {terms.map((term, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-[32px] bg-zinc-900/40 border border-zinc-800"
            >
              <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{term.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{term.content}</p>
            </motion.div>
          ))}
        </div>

        <footer className="mt-24 pt-12 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest">
            AX-7700 Systems Infrastructure Division | Enforcement Shard
          </p>
        </footer>
      </div>
    </div>
  );
}
