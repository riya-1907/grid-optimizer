import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { PublicNav } from "../components/Navigation";

export default function FaqPage() {
  const faqs = [
    {
      q: "What exactly is GridOptimizer?",
      a: "GridOptimizer is an algorithmic orchestration engine designed to reduce energy and water waste in large-scale industrial and municipal infrastructures using sharded telemetry data."
    },
    {
      q: "How does the AI optimize my bill?",
      a: "The AI analyzes millions of consumption points to identify wasteful patterns. It then automatically shifts heavy load tasks to lower-cost time windows or optimizes flow rates in real-time."
    },
    {
      q: "Is my infrastructure data secure?",
      a: "Absolutely. All telemetry is sharded and encrypted using AES-256 standards. Each node operates within its own isolation layer to ensure maximum grid integrity."
    },
    {
      q: "How long does deployment take?",
      a: "Standard edge-node deployment takes less than 24 hours. Full core shard integration for municipal clusters typically resolves within 3 operational cycles."
    },
    {
      q: "Can I use GridOptimizer in a residential building?",
      a: "While currently optimized for Enterprise and Municipal grids, our 'Pro' plan is designed for high-density residential complexes and smart building clusters."
    },
    {
      q: "What is a 'Telemetry Shard'?",
      a: "A shard is a discrete packet of infrastructure data. By sharding data, we ensure that no single breach can reveal the entire consumption profile of your facility."
    },
    {
      q: "Does GridOptimizer support renewable energy?",
      a: "Yes. Our engine is specifically tuned to prioritize renewable energy sources (Solar/Wind) during peak generation windows to maximize LEED scores."
    },
    {
      q: "How often are the AI models updated?",
      a: "Our neural shards undergo continuous learning. Major model releases occur every 48 hours to account for evolving seasonal and environmental consumption shifts."
    },
    {
      q: "What happens if a node loses connectivity?",
      a: "Each edge-node has fail-safe protocols. The system reverts to its last known optimal state until local telemetry uplink is re-established."
    },
    {
      q: "How do I get started with enterprise sharding?",
      a: "Reach out via our Contact terminal. Our system architects will evaluate your node density and provide a customized optimization vector within 48 hours."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 pt-40 pb-24">
      <PublicNav />
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mb-20"
        >
          <p className="text-emerald-500 font-mono text-xs font-bold uppercase tracking-[0.2em] mb-4">Support Shard</p>
          <h1 className="text-6xl font-black tracking-tighter text-white mb-6">Common Inquiries.</h1>
          <p className="text-zinc-500 text-lg leading-relaxed">
            Quick responses to the most frequent questions regarding grid orchestration, 
            telemetry security, and algorithmic optimization.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-[32px] overflow-hidden bg-zinc-900/30 border border-zinc-800 transition-colors hover:bg-zinc-900/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 flex items-center justify-between text-left group"
              >
                <span className="font-bold text-lg tracking-tight text-white group-hover:text-emerald-500 transition-colors">
                  {faq.q}
                </span>
                <div className={`p-2 rounded-xl bg-zinc-950 border border-zinc-800 transition-transform duration-300 ${openIndex === i ? 'rotate-45' : ''}`}>
                  <Plus className="size-4 text-emerald-500" />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 text-zinc-400 leading-relaxed text-sm max-w-2xl border-t border-zinc-800/10 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
