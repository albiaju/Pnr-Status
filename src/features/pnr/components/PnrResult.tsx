"use client";

import { motion } from "framer-motion";
import { TrainTrack, CalendarClock, User, MapPin, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { PnrData } from "../types/pnr";
import { cn } from "@/lib/utils";

interface PnrResultProps {
  data: PnrData;
}

export default function PnrResult({ data }: PnrResultProps) {
  // Helper to determine status color
  const getStatusColor = (status: string) => {
    if (status.includes("CNF")) return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    if (status.includes("WL")) return "text-amber-400 bg-amber-400/10 border-amber-400/20";
    if (status.includes("RAC")) return "text-blue-400 bg-blue-400/10 border-blue-400/20";
    if (status.includes("CAN")) return "text-red-400 bg-red-400/10 border-red-400/20";
    return "text-slate-300 bg-slate-800 border-slate-700";
  };

  const getStatusIcon = (status: string) => {
    if (status.includes("CNF")) return <CheckCircle2 className="w-4 h-4" />;
    if (status.includes("WL")) return <Clock className="w-4 h-4" />;
    return <AlertCircle className="w-4 h-4" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto space-y-6 z-20"
    >
      {/* Top Header Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-blue-400 font-mono text-xl tracking-wider font-semibold">PNR: {data.pnr}</span>
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-medium border border-slate-700 text-slate-300">
                {data.quota} Quota
              </span>
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-medium border border-slate-700 text-slate-300">
                Class {data.class}
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              {data.trainName} 
              <span className="text-xl text-slate-400 font-normal">({data.trainNo})</span>
            </h2>
          </div>
          
          <div className="text-right flex flex-col items-start md:items-end">
            <span className="text-slate-400 text-sm mb-1 flex items-center gap-2">
              <CalendarClock className="w-4 h-4" /> Boarding Date
            </span>
            <span className="text-xl font-semibold text-white">{data.doj}</span>
            <span className="text-sm text-amber-300/80 mt-1 flex items-center gap-1">
              Chart Prepared: {data.chartPrepared ? "Yes" : "No"}
            </span>
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="mt-8 pt-8 border-t border-slate-700/50 flex flex-col sm:flex-row items-start justify-between gap-6 relative z-10">
          <div className="flex-1">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block mb-1">Boarding</span>
            <div className="text-lg font-medium text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              {data.boardingStationName} ({data.boardingPoint})
            </div>
          </div>
          
          <div className="flex-1 px-4 flex flex-col items-center justify-center opacity-50 hidden sm:flex">
             <div className="w-full border-t-2 border-dashed border-slate-600 relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 px-2">
                 <TrainTrack className="w-6 h-6 text-slate-400" />
               </div>
             </div>
          </div>

          <div className="flex-1 sm:text-right">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block mb-1">Destination</span>
            <div className="text-lg font-medium text-white flex items-center sm:justify-end gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              {data.destinationStationName} ({data.destinationStation})
            </div>
          </div>
        </div>
      </div>

      {/* Prediction Card (If exists) */}
      {data.prediction && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass border-blue-500/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-blue-900/40 to-indigo-900/40"
        >
          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <TrainTrack className="w-5 h-5 text-blue-400" />
              AI Confirmation Prediction
            </h3>
            <p className="text-slate-300 text-sm mt-1">Based on historical trends for this train and route.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-white">{data.prediction.chance}%</div>
              <div className="text-sm text-blue-300">{data.prediction.status}</div>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-slate-700 relative flex items-center justify-center">
              <div 
                className="absolute inset-[-4px] rounded-full border-4 border-emerald-400/80 "
                style={{ clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 ${100 - data.prediction.chance}%)` }}
              ></div>
              <span className="text-lg font-semibold text-white">{data.prediction.chance}</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Passengers List */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-700/50 bg-slate-900/40">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-blue-400" />
            Passenger Information
          </h3>
        </div>
        <div className="divide-y divide-slate-700/50">
          {data.passengerInfo.length > 0 ? (
            data.passengerInfo.map((passenger, index) => (
              <div key={index} className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 font-semibold">
                    #{passenger.passengerSerialNumber}
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Booking Status</div>
                    <div className="font-mono font-medium text-slate-200">
                      {passenger.bookingStatus || "N/A"}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:items-end">
                  <div className="text-sm text-slate-400 mb-1">Current Status</div>
                  <div className={cn(
                    "px-3 py-1 rounded-full border text-sm font-semibold flex items-center gap-2 font-mono",
                    getStatusColor(passenger.currentStatus)
                  )}>
                    {getStatusIcon(passenger.currentStatus)}
                    {passenger.currentStatus || "Fetching..."} {(passenger.currentCoachId && passenger.currentCoachId) ? `• ${passenger.currentCoachId}, ${passenger.currentBerthNo} ${passenger.currentBerthCode}` : ""}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-4 opacity-50" />
              <p className="text-slate-400 font-medium">No live passenger status available for this PNR.</p>
              <p className="text-slate-500 text-sm mt-1">This can happen if the PNR is very old or the IRCTC servers are busy.</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
