/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Sidebar } from './components/dashboard/Navigation';
import { StatsCards } from './components/dashboard/StatsCards';
import { UsageChart } from './components/dashboard/UsageChart';
import { MachineryPanel, SuggestionsPanel } from './components/dashboard/BentoPanels';
import { PatternAnalysis } from './components/dashboard/PatternAnalysis';
import { CostBreakdown } from './components/dashboard/CostBreakdown';
import { AiChatAssistant } from './components/dashboard/AiChatAssistant';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { MachineryStatus } from './types';
import SettingsPage from './pages/Settings';
import AnalyticsPage from './pages/Analytics';
import ResourcesPage from './pages/Resources';
import AllocationsPage from './pages/Allocations';
import StatusPage from './pages/Status';
import AuthPage from './pages/Auth';
import LandingPage from './pages/Landing';
import ContactPage from './pages/Contact';
import PrivacyPage from './pages/Privacy';
import TermsPage from './pages/Terms';
import FaqPage from './pages/FAQ';
import PricingPage from './pages/Pricing';
import { useLocation, useNavigate } from 'react-router-dom';

const DEMO_DATA = [
  { timestamp: new Date(Date.now() - 6 * 3600000).toISOString(), energy: 450, water: 2100 },
  { timestamp: new Date(Date.now() - 5 * 3600000).toISOString(), energy: 520, water: 2300 },
  { timestamp: new Date(Date.now() - 4 * 3600000).toISOString(), energy: 480, water: 1900 },
  { timestamp: new Date(Date.now() - 3 * 3600000).toISOString(), energy: 510, water: 2150 },
  { timestamp: new Date(Date.now() - 2 * 3600000).toISOString(), energy: 490, water: 2050 },
  { timestamp: new Date(Date.now() - 1 * 3600000).toISOString(), energy: 530, water: 2200 },
  { timestamp: new Date().toISOString(), energy: 580, water: 2400 },
];

const PATTERNS = [
  { hour: 0, peakProbability: 0.1 },
  { hour: 3, peakProbability: 0.15 },
  { hour: 6, peakProbability: 0.3 },
  { hour: 9, peakProbability: 0.75 },
  { hour: 12, peakProbability: 0.85 },
  { hour: 15, peakProbability: 0.95 },
  { hour: 18, peakProbability: 0.6 },
  { hour: 21, peakProbability: 0.2 },
];

function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-zinc-900/50 border border-zinc-800 rounded-3xl ${className}`} />
  );
}

function Dashboard({ 
  suggestions, 
  lastUpdated, 
  handleRefresh, 
  consumption, 
  machinery, 
  handleApplySuggestion, 
  handleDismissSuggestion,
  handleUpdateMachinery 
}: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 lg:p-12 space-y-12 max-w-[1800px] mx-auto w-full"
    >
      <motion.div 
         initial={{ opacity: 0, y: -10 }}
         animate={{ opacity: 1, y: 0 }}
      >
        <Alert className="bg-emerald-500/5 border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center gap-4 py-5 px-8 shadow-lg shadow-emerald-950/10 backdrop-blur-sm">
          <Database className="size-5 shrink-0 animate-pulse" />
          <div className="flex-1">
            <AlertDescription className="text-sm font-medium">
              <span className="font-bold uppercase tracking-[0.2em] mr-3">System Operational:</span>
              Grid telemetry active across 422 nodes. Efficiency score is within optimum 90% threshold.
            </AlertDescription>
          </div>
        </Alert>
      </motion.div>

      <StatsCards usageData={consumption} totalSavings={12480} monthlySavings={2100} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        <div className="xl:col-span-8">
          <UsageChart data={consumption} />
        </div>
        <div className="xl:col-span-4 flex flex-col gap-10">
          <PatternAnalysis patterns={PATTERNS} />
          <CostBreakdown machinery={machinery} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-12">
        <MachineryPanel machinery={machinery} onToggle={handleUpdateMachinery} />
        <SuggestionsPanel 
          suggestions={suggestions} 
          onApply={handleApplySuggestion}
          onDismiss={handleDismissSuggestion}
        />
      </div>
    </motion.div>
  );
}

function AppContent({ 
  suggestions, 
  lastUpdated, 
  handleRefresh, 
  consumption, 
  machinery, 
  handleApplySuggestion, 
  handleDismissSuggestion,
  handleUpdateMachinery,
  isLoading
}: any) {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthPage = location.pathname === '/auth';
  const isLandingPage = location.pathname === '/';
  const isPublicPage = ['/', '/auth', '/contact', '/privacy', '/terms', '/faq', '/pricing'].includes(location.pathname);

  useEffect(() => {
    const session = localStorage.getItem('mock_session');
    // Redirect to auth only if not on public pages
    if (!session && !isPublicPage) {
      navigate('/auth');
    }
  }, [location.pathname, navigate, isPublicPage]);

  if (isPublicPage) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/pricing" element={<PricingPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      <Sidebar />
      
      <div className="md:pl-64 flex flex-col min-h-screen transition-all duration-300">
        <Header 
          suggestionCount={suggestions.length} 
          lastUpdated={lastUpdated} 
          onRefresh={handleRefresh} 
        />
        
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 lg:p-12 space-y-12 max-w-[1800px] mx-auto w-full"
              >
                <Skeleton className="h-20" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <Skeleton className="h-48" />
                  <Skeleton className="h-48" />
                  <Skeleton className="h-48" />
                  <Skeleton className="h-48" />
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                  <Skeleton className="xl:col-span-8 h-[500px]" />
                  <div className="xl:col-span-4 flex flex-col gap-10">
                    <Skeleton className="h-[230px]" />
                    <Skeleton className="h-[230px]" />
                  </div>
                </div>
              </motion.div>
            ) : (
              <Routes>
                <Route 
                  path="/dashboard" 
                  element={
                    <Dashboard 
                      suggestions={suggestions}
                      lastUpdated={lastUpdated}
                      handleRefresh={handleRefresh}
                      consumption={consumption}
                      machinery={machinery}
                      handleApplySuggestion={handleApplySuggestion}
                      handleDismissSuggestion={handleDismissSuggestion}
                      handleUpdateMachinery={handleUpdateMachinery}
                    />
                  } 
                />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/allocations" element={<AllocationsPage />} />
                <Route path="/status" element={<StatusPage />} />
                <Route path="*" element={<Dashboard 
                      suggestions={suggestions}
                      lastUpdated={lastUpdated}
                      handleRefresh={handleRefresh}
                      consumption={consumption}
                      machinery={machinery}
                      handleApplySuggestion={handleApplySuggestion}
                      handleDismissSuggestion={handleDismissSuggestion}
                      handleUpdateMachinery={handleUpdateMachinery}
                    />} /> 
              </Routes>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-auto px-12 py-8 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono text-zinc-600 tracking-[0.25em] font-bold uppercase text-center md:text-left">
            <div>BUILDING_ID: AX-7700 | NODE_LOCAL: 01 | SHARD: 0x4f2</div>
            <div className="flex flex-wrap justify-center gap-10">
              <span className="flex items-center gap-2 group cursor-pointer hover:text-emerald-500 transition-colors">
                <span className="size-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)] group-hover:animate-ping" /> 
                CLOUD_SYNC: OK
              </span>
              <span className="flex items-center gap-2 group cursor-pointer hover:text-blue-400 transition-colors">
                <span className="size-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,0.5)]" /> 
                GRID_AUTH: ACTIVE
              </span>
            </div>
          </div>
        </footer>
      </div>

      <AiChatAssistant />
      <Toaster />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [consumption, setConsumption] = useState(DEMO_DATA);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      toast.success("Grid telemetry connected", {
        description: "Monitoring 422 sub-meters in real-time."
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const [machinery, setMachinery] = useState<MachineryStatus[]>([
    { id: '1', name: 'Zone A HVAC', status: 'running', type: 'hvac', hourlyCost: 4.5, currentLoad: 82, optimalHours: [2, 3, 4] },
    { id: '2', name: 'Main Water Pump', status: 'idle', type: 'pump', hourlyCost: 1.2, currentLoad: 0, optimalHours: [1, 5] },
    { id: '3', name: 'Lobby Lighting', status: 'running', type: 'lighting', hourlyCost: 0.85, currentLoad: 100, optimalHours: [19, 20] },
    { id: '4', name: 'Chiller Unit', status: 'off', type: 'hvac', hourlyCost: 12.0, currentLoad: 0, optimalHours: [0, 1, 2] },
  ]);

  const [suggestions, setSuggestions] = useState([
    {
      id: '1',
      action: 'schedule',
      machinery: 'Zone A HVAC',
      description: 'Shift load to 2:00 AM for $45.50 estimated daily savings.',
      estimatedSavings: 45.5,
      priority: 'high',
      confidence: 94,
    },
    {
      id: '2',
      action: 'switch-off',
      machinery: 'Lobby Lighting',
      description: 'Occupancy sensors detect 0% activity in Zone B.',
      estimatedSavings: 12.25,
      priority: 'medium',
      confidence: 88,
    },
  ]);

  const handleRefresh = () => {
    setLastUpdated(new Date());
    toast.info("Updating data vectors...");
  };

  const handleApplySuggestion = (id: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== id));
    toast.success('Optimization pattern applied to grid controller.');
  };

  const handleDismissSuggestion = (id: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== id));
    toast.info('Suggestion archived.');
  };

  const handleUpdateMachinery = (id: string, status: string) => {
    setMachinery(prev => prev.map(m => m.id === id ? { ...m, status: status as any, currentLoad: status === 'running' ? 80 : 0 } : m));
    toast.success(`System state updated`);
  };

  return (
    <Router>
      <TooltipProvider>
        <AppContent 
          suggestions={suggestions}
          lastUpdated={lastUpdated}
          handleRefresh={handleRefresh}
          consumption={consumption}
          machinery={machinery}
          handleApplySuggestion={handleApplySuggestion}
          handleDismissSuggestion={handleDismissSuggestion}
          handleUpdateMachinery={handleUpdateMachinery}
          isLoading={isLoading}
        />
      </TooltipProvider>
    </Router>
  );
}
