/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MachineryStatus } from "../../types";
import { motion, AnimatePresence } from "motion/react";
import { Power, X } from "lucide-react";

export function MachineryPanel({ machinery, onToggle }: { machinery: MachineryStatus[]; onToggle: (id: string, s: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Card className="bg-zinc-900/40 border-zinc-800 rounded-3xl h-full border hover:bg-zinc-900/60 transition-all hover:border-zinc-700 shadow-xl shadow-black/20 overflow-hidden">
        <CardHeader className="p-8 pb-4">
          <CardTitle className="text-sm font-bold tracking-[0.2em] text-zinc-500 uppercase">Machine Status</CardTitle>
        </CardHeader>
        <CardContent className="p-8 pt-4 space-y-8">
          {machinery.map((m, i) => (
            <div key={m.id} className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-zinc-200 font-sans tracking-tight">{m.name}</p>
                  <p className="text-[10px] font-mono text-zinc-500 tracking-wider">UNIT_ID: {m.id.substring(0, 8).toUpperCase()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${m.status === 'running' ? 'text-emerald-500' : 'text-zinc-500'}`}>
                      {m.status} {m.status === 'running' && `(${m.currentLoad}%)`}
                    </span>
                  </div>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => onToggle(m.id, m.status === 'running' ? 'idle' : 'running')}
                    className={`h-8 w-8 p-0 rounded-full border border-zinc-800 ${m.status === 'running' ? 'text-emerald-500 bg-emerald-500/5' : 'text-zinc-500 hover:text-zinc-300'} transition-all active:scale-90`}
                  >
                    <Power className="size-3.5" />
                  </Button>
                </div>
              </div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${m.status === 'running' ? m.currentLoad : 0}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full rounded-full ${m.status === 'running' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 'bg-zinc-600'}`}
                  />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function SuggestionsPanel({ suggestions, onApply, onDismiss }: { suggestions: any[], onApply: (id: string) => void, onDismiss: (id: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ y: -5 }}
    >
      <Card className="bg-zinc-900 border-zinc-800 rounded-3xl h-full border overflow-hidden shadow-xl shadow-black/20 hover:bg-zinc-900/60 transition-all hover:border-zinc-700">
        <CardHeader className="p-8 pb-4 flex-row items-center justify-between">
          <CardTitle className="text-sm font-bold tracking-[0.2em] text-zinc-500 uppercase">AI Recommendations</CardTitle>
          <Badge className="bg-zinc-800 text-emerald-400 text-[10px] font-mono border-none px-2.5 py-0.5 rounded uppercase tracking-widest">{suggestions.length} Active</Badge>
        </CardHeader>
        <CardContent className="p-8 pt-4">
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {suggestions.map((s, i) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30, scale: 0.95 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                    delay: i * 0.05
                  }}
                  className="flex items-center gap-6 p-5 bg-zinc-950/50 border-l-2 border-emerald-500 transition-all hover:bg-zinc-950/80 group rounded-r-xl"
                >
                  <div className="flex-1 space-y-1">
                    <p className="text-xs font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors uppercase tracking-tight">{s.description || `${s.action} ${s.machinery}`}</p>
                    <p className="text-[10px] text-zinc-500 font-medium">Estimated monthly saving: <span className="text-emerald-500/80 font-bold">${s.estimatedSavings || 0}</span></p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button 
                      size="sm" 
                      onClick={() => onApply(s.id)}
                      className="px-4 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-mono transition-all rounded uppercase font-bold tracking-widest border border-emerald-500/50 active:scale-95"
                    >
                      Apply
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => onDismiss(s.id)}
                      className="p-2 h-9 w-9 bg-zinc-800 hover:bg-red-500/10 hover:text-red-400 text-zinc-500 transition-all rounded active:scale-95 border border-zinc-700/50"
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
              {suggestions.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-12 text-center"
                >
                  <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">No pending recommendations</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
