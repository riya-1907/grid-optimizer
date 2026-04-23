import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, ShieldCheck, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Mock session check
  useEffect(() => {
    const session = localStorage.getItem('mock_session');
    if (session) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      if (isSignup) {
        toast.success('Registration successful. Access granted.', {
          description: 'Initializing node telemetry handlers...'
        });
        setIsSignup(false);
      } else {
        if (email && password) {
          localStorage.setItem('mock_session', 'active');
          toast.success('Authentication Verified', {
            description: 'Welcome back to GridOptimizer Core.'
          });
          navigate('/dashboard');
        } else {
          toast.error('Invalid credentials');
        }
      }
    } catch (error: any) {
      toast.error('Authentication Error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background patterns matching the dashboard */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] size-96 rounded-full border border-emerald-500/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] size-96 rounded-full border border-blue-500/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-md bg-zinc-900/40 border-zinc-800 backdrop-blur-xl p-10 rounded-[32px] shadow-2xl shadow-black/50 border relative z-10">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 mb-6">
              <ShieldCheck className="size-8 text-emerald-500" />
            </div>
            <h1 className="text-3xl font-light tracking-tight text-white flex items-center gap-2">
              Grid<span className="font-bold text-emerald-500">Optimizer</span>
            </h1>
            <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.25em] mt-2 font-bold">
              Secure Terminal Access
            </p>
          </div>

          {/* FIX: Form with autocomplete off to prevent auto-submission on autofill */}
          <form 
            onSubmit={handleAuth} 
            className="space-y-6" 
            autoComplete="off"
          >
            <AnimatePresence mode="wait">
              {isSignup && (
                <motion.div
                  key="signup-name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <Label htmlFor="name" className="text-zinc-400 font-mono text-[10px] uppercase tracking-widest font-bold">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="System Operator"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-zinc-950/50 border-zinc-800 text-white placeholder-zinc-700 h-12 rounded-xl focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-sans"
                    disabled={isLoading}
                    autoComplete="off"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-400 font-mono text-[10px] uppercase tracking-widest font-bold">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@grid.core"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-zinc-950/50 border-zinc-800 text-white placeholder-zinc-700 h-12 rounded-xl focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-sans"
                disabled={isLoading}
                autoComplete="off"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-400 font-mono text-[10px] uppercase tracking-widest font-bold">
                Access Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-zinc-950/50 border-zinc-800 text-white placeholder-zinc-700 h-12 rounded-xl focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-sans"
                disabled={isLoading}
                autoComplete="off"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/20 active:scale-[0.98] mt-4 uppercase tracking-[0.1em] text-xs"
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (isSignup ? 'Initialize Account' : 'Verify Identity')}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-800"></div>
            </div>
            <div className="relative flex justify-center text-[10px] font-mono font-bold uppercase tracking-widest">
              <span className="px-4 bg-zinc-900/50 text-zinc-600">Cross-Node Auth</span>
            </div>
          </div>

          <div className="mt-8 text-center space-y-4">
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
              {isSignup ? 'Already registered?' : "Authentication required for shard access"}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setEmail('');
                  setPassword('');
                  setName('');
                }}
                className="text-emerald-500 hover:text-emerald-400 font-black transition-colors"
              >
                {isSignup ? 'SIGN IN' : 'REGISTER'}
              </button>
            </p>
          </div>

          <div className="mt-10 flex justify-center items-center gap-6 opacity-30">
            <div className="flex flex-col items-center">
              <Cpu className="size-4 mb-2" />
              <span className="text-[8px] font-mono font-bold uppercase tracking-[0.2em]">Compute</span>
            </div>
            <div className="w-px h-6 bg-zinc-800" />
            <div className="flex flex-col items-center">
              <ShieldCheck className="size-4 mb-2" />
              <span className="text-[8px] font-mono font-bold uppercase tracking-[0.2em]">Secure</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
