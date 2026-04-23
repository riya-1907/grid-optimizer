/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MachineryStatus } from "../../types";
import { motion } from "motion/react";

export function CostBreakdown({ machinery }: { machinery: MachineryStatus[] }) {
  const categories = [
    { label: 'HVAC Systems', amount: 1240.50, color: 'emerald-500' },
    { label: 'Pumping Array', amount: 840.20, color: 'blue-400' },
    { label: 'Lighting Grid', amount: 450.00, color: 'emerald-400' },
    { label: 'Server Room', amount: 920.00, color: 'zinc-400' }
  ];

  return (
    <Card className="bg-zinc-900/40 border-zinc-800 rounded-3xl h-full border hover:bg-zinc-900/60 transition-colors shadow-xl shadow-black/20">
      <CardHeader className="p-8 pb-4">
        <CardTitle className="text-sm font-bold tracking-[0.2em] text-zinc-500 uppercase">Cost Distribution</CardTitle>
      </CardHeader>
      <CardContent className="p-8 pt-4 space-y-6">
        <div className="space-y-4">
          {categories.map((cat, i) => (
            <div key={cat.label} className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-400 font-sans">{cat.label}</span>
                <span className="text-zinc-100 font-mono font-bold">${cat.amount.toFixed(2)}</span>
              </div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(cat.amount / 3450) * 100}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className={`h-full bg-${cat.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-zinc-800 flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Aggregate Total</span>
          <span className="text-2xl font-bold text-zinc-100 tracking-tighter">$3,450.70</span>
        </div>
      </CardContent>
    </Card>
  );
}
