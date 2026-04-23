/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Send, X, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { chatWithAssistant } from "../../services/geminiService";

export function AiChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Hello! I'm your Grid Optimizer Assistant. How can I help you improve efficiency today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const history = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
    }));
    history.push({ role: 'user', parts: [{ text: userMessage }] });

    const response = await chatWithAssistant(history);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4"
          >
            <Card className="w-80 sm:w-96 h-[500px] bg-zinc-950 border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden rounded-3xl border">
              <CardHeader className="p-5 border-b border-zinc-800 bg-zinc-900/40 flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <Sparkles className="size-4 text-black" />
                  </div>
                  <CardTitle className="text-sm font-bold text-zinc-100 tracking-tight uppercase">System Oracle</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="size-8 text-zinc-500 hover:text-zinc-100">
                  <X className="size-4" />
                </Button>
              </CardHeader>
              <CardContent className="flex-1 p-0 flex flex-col h-full bg-zinc-950">
                <ScrollArea className="flex-1 p-5" viewportRef={scrollRef}>
                  <div className="space-y-5">
                    {messages.map((m, i) => (
                      <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          m.role === 'user' 
                            ? 'bg-zinc-100 text-zinc-900 font-medium rounded-br-none shadow-lg' 
                            : 'bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-bl-none'
                        }`}>
                          {m.content}
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-zinc-900 rounded-2xl px-4 py-2 rounded-bl-none border border-zinc-800">
                          <Loader2 className="size-4 animate-spin text-emerald-500" />
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
                <div className="p-5 border-t border-zinc-800 bg-zinc-900/20">
                  <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Consult the grid oracle..."
                      className="bg-zinc-900 border-zinc-800 text-zinc-100 h-11 rounded-xl focus-visible:ring-emerald-500/20"
                    />
                    <Button type="submit" size="icon" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shrink-0 h-11 w-11 shadow-lg shadow-emerald-900/10">
                      <Send className="size-4" />
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className={`size-14 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 ${
          isOpen ? 'bg-white text-black' : 'bg-purple-600 text-white'
        }`}
      >
        {isOpen ? <X className="size-6" /> : <Bot className="size-6" />}
      </Button>
    </div>
  );
}
