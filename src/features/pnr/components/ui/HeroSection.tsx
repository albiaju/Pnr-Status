import { motion } from "framer-motion";
import { Train } from "lucide-react";

export default function HeroSection() {
  return (
    <motion.div 
      key="hero"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, height: 0, overflow: "hidden", marginBottom: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="w-full max-w-3xl flex flex-col items-center text-center space-y-6 z-10 pt-8"
    >
      <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
        <Train className="w-4 h-4" />
        <span>Live IRCTC Train Status</span>
      </div>
      
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-400 mt-2 mb-4 leading-[1.1] pb-2">
        Track Your Journey <br className="hidden sm:block" /> with Confidence
      </h1>
      
      <p className="text-lg sm:text-xl text-slate-400 max-w-2xl font-light">
        Get real-time PNR status updates, predictive confirmation chances, and live train tracking in a beautiful interface.
      </p>
    </motion.div>
  );
}
