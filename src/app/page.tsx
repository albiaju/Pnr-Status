"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import PnrResult from "@/features/pnr/components/PnrResult";
import HeroSection from "@/features/pnr/components/ui/HeroSection";
import FeaturesGrid from "@/features/pnr/components/ui/FeaturesGrid";
import SearchForm from "@/features/pnr/components/ui/SearchForm";
import { PnrService } from "@/features/pnr/services/pnrService";
import { PnrData } from "@/features/pnr/types/pnr";

export default function Home() {
  const [pnr, setPnr] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PnrData | null>(null);
  
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pnr.length !== 10) return;
    
    setIsSearching(true);
    setError(null);
    setResult(null);

    try {
      const data = await PnrService.fetchStatus(pnr);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center pt-16 pb-12 px-4 sm:px-6 relative overflow-hidden">
      
      <AnimatePresence mode="wait">
        {!result && <HeroSection />}
      </AnimatePresence>

      <motion.div 
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className={`w-full max-w-xl z-30 transition-all duration-700 ${result ? "mt-4 mb-8" : "mt-12"}`}
      >
        <SearchForm 
          pnr={pnr} 
          setPnr={setPnr} 
          isSearching={isSearching} 
          onSubmit={handleSearch} 
        />
        
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-4 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm font-medium"
            >
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full"
          >
            <PnrResult data={result} />
          </motion.div>
        ) : (
          <FeaturesGrid />
        )}
      </AnimatePresence>

      <footer className="mt-auto py-12 flex flex-col items-center gap-6">
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        <div className="flex flex-col items-center gap-2 group">
          <span className="text-slate-500 text-xs font-medium uppercase tracking-[0.2em] opacity-80 group-hover:opacity-100 transition-opacity">
            Crafted with <span className="text-blue-500 inline-block animate-pulse mx-1">❤️</span> by
          </span>
          <span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            ALBI AJU
          </span>
        </div>
      </footer>
    </main>
  );
}
