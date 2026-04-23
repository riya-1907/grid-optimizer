/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";

export function PatternAnalysis({ patterns }: { patterns: any[] }) {
  // Use subsets of patterns for a concise view
  const displayPatterns = patterns.filter((_, i) => i % 6 === 0).slice(0, 4);

  return (
    <Card className="bg-zinc-900/40 border-zinc-800 rounded-3xl h-full border hover:bg-zinc-900/60 transition-colors shadow-xl shadow-black/20">
      <CardHeader className="p-8 pb-4">
        <CardTitle className="text-sm font-bold tracking-[0.2em] text-zinc-500 uppercase">Behavioral Insights</CardTitle>
      </CardHeader>
      <CardContent className="p-8 pt-4">
         <div className="relative h-40 flex items-end gap-3 justify-between">
            {displayPatterns.map((p, i) => (
              <div key={p.hour} className="flex-1 flex flex-col items-center gap-3 h-full">
                <div className="flex-1 w-full bg-zinc-800 rounded-xl relative overflow-hidden group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${p.peakProbability * 100}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="absolute bottom-0 w-full bg-emerald-500/80 group-hover:bg-emerald-500 transition-colors"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-mono font-bold text-white bg-black/50 px-1.5 py-0.5 rounded">{Math.round(p.peakProbability * 100)}%</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 font-bold uppercase tracking-widest">{p.hour}:00</span>
              </div>
            ))}
         </div>
         <div className="mt-8 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl">
            <p className="text-xs text-emerald-400 font-medium leading-relaxed">
              <span className="font-bold">Pattern Alert:</span> Grid stability is currently at peak capacity. AI recommends shifting tertiary loads to off-peak slots.
            </p>
         </div>
      </CardContent>
    </Card>
  );
}
