"use client";

import { Search, ArrowRight } from "lucide-react";

interface SearchFormProps {
  pnr: string;
  setPnr: (pnr: string) => void;
  isSearching: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SearchForm({ pnr, setPnr, isSearching, onSubmit }: SearchFormProps) {
  const handlePnrChange = (value: string) => {
    // Remove all non-digits and limit to 10
    const cleaned = value.replace(/\D/g, '').slice(0, 10);
    setPnr(cleaned);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    handlePnrChange(pastedData);
  };

  return (
    <div className="glass-card rounded-3xl p-2 sm:p-3 hover:border-blue-500/30 transition-colors duration-500">
      <form onSubmit={onSubmit} className="relative flex items-center w-full">
        <div className="absolute left-6 text-blue-400/70 z-10">
          <Search className="w-6 h-6" />
        </div>
        
        <input
          type="text"
          value={pnr}
          onChange={(e) => handlePnrChange(e.target.value)}
          onPaste={handlePaste}
          placeholder="Enter 10-digit PNR number"
          className="w-full bg-slate-900/50 text-white placeholder:text-slate-500 rounded-2xl py-4 sm:py-5 pl-16 pr-32 text-lg sm:text-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-slate-700/50 transition-all tracking-wider"
          required
        />
        
        <button
          type="submit"
          disabled={pnr.length !== 10 || isSearching}
          className="absolute right-2 sm:right-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl transition-all shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 group z-10"
        >
          {isSearching ? (
            <>
              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span className="hidden sm:inline">Checking</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Check Status</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
