import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";
import { useEffect, useState } from "react";

export function PublicNav() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const session = localStorage.getItem('mock_session');
    setIsAuthenticated(!!session);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/[0.05] bg-zinc-950/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <h1 className="text-2xl font-light tracking-tight text-white flex items-center gap-1 group-hover:opacity-80 transition-opacity">
            Grid<span className="font-black text-emerald-500">Optimizer</span>
          </h1>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Features</a>
          <Link to="/pricing" className={`text-sm font-medium transition-colors ${location.pathname === '/pricing' ? 'text-emerald-500' : 'text-zinc-400 hover:text-white'}`}>Pricing</Link>
          <Link to="/faq" className={`text-sm font-medium transition-colors ${location.pathname === '/faq' ? 'text-emerald-500' : 'text-zinc-400 hover:text-white'}`}>FAQ</Link>
          <Link to="/contact" className={`text-sm font-medium transition-colors ${location.pathname === '/contact' ? 'text-emerald-500' : 'text-zinc-400 hover:text-white'}`}>Contact</Link>
          <div className="h-4 w-px bg-zinc-800" />
          {!isAuthenticated ? (
            <>
              <Link to="/auth">
                <Button variant="ghost" className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-white">Sign In</Button>
              </Link>
              <Link to="/auth">
                <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl px-6">Get Started</Button>
              </Link>
            </>
          ) : (
            <Link to="/dashboard">
              <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl px-6 flex items-center gap-2">
                <LayoutDashboard className="size-4" /> Go to Dashboard
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
