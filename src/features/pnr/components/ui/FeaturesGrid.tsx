import { motion } from "framer-motion";
import { Activity, MapPin, ShieldCheck } from "lucide-react";

export default function FeaturesGrid() {
  const features = [
    { icon: ShieldCheck, title: "Smart Prediction", desc: "Machine learning based confirmation probability for waitlisted tickets." },
    { icon: Activity, title: "Real-time Updates", desc: "Instantly fetch the latest status directly from official reservation systems." },
    { icon: MapPin, title: "Journey Insights", desc: "Detailed breakdown of your coaching, berth numbers, and routing." },
  ];

  return (
    <motion.div
      key="features"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 1, delay: 0.6 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-24 px-4 z-10"
    >
      {features.map((feature, i) => (
        <div key={i} className="glass rounded-2xl p-6 flex flex-col items-center text-center space-y-4 hover:-translate-y-1 transition-transform duration-300">
          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-2">
            <feature.icon className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
        </div>
      ))}
    </motion.div>
  );
}
