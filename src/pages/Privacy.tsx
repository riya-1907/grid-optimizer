import { motion } from "motion/react";
import { PublicNav } from "../components/Navigation";

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Data Collection Protocols",
      content: "GridOptimizer collects telemetry data including energy load patterns, water flow rates, and node performance metrics. This data is essential for algorithmic optimization and grid stability."
    },
    {
      title: "2. Use of Sharded Telemetry",
      content: "Information collected is processed through distributed neural shards to generate optimization vectors. We never sell raw node data to third-party entities. Your building's consumption signature remains encrypted."
    },
    {
      title: "3. Identity Protection",
      content: "Operational identities (usernames, email addresses) are secured using industry-standard hashing protocols. We maintain strict non-repudiation logs for all system-level commands."
    },
    {
      title: "4. Security Standards",
      content: "All data transmission between edge meters and our core shards is encrypted using AES-256 military-grade standard. We undergo regular pentesting to ensure grid integrity."
    },
    {
      title: "5. Policy Updates",
      content: "We reserve the right to update these protocols as grid technology evolves. System operators will be notified of major cryptographic or policy shifts."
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
          <p className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em]">Compliance Shard</p>
          <h1 className="text-6xl font-black tracking-tighter text-white">Privacy Policy.</h1>
          <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest leading-loose">
            Last Updated: Shard Cycle 2026.04.23 | Ref: CORE-PRIV-001
          </p>
        </motion.div>

        <div className="space-y-12">
          {sections.map((section, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-[32px] bg-zinc-900/40 border border-zinc-800"
            >
              <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{section.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </div>

        <footer className="mt-24 pt-12 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest">
            GridOptimizer Core Cryptography Unit | For legal inquiries: legal@gridoptimize.io
          </p>
        </footer>
      </div>
    </div>
  );
}
