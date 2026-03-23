import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Target, Activity, Zap, Shield, Box, Cpu, ChevronRight, Share2, Terminal } from "lucide-react";

const useCases = [
  {
    id: "01",
    category: "FINANCIAL_OPS",
    title: "Neural Fraud Detection",
    desc: "Autonomous identification of high-velocity transaction anomalies across global banking networks. Our neural weight tuning reduces false positives by 84% while maintaining sub-10ms response latency.",
    img: "/pics/usecases/Neural Fraud Detection.png",
    metrics: ["99.9% ACCURACY", "14MS LATENCY", "SOC 2 TYPE II"],
    icon: <Shield className="w-5 h-5" />,
    status: "MISSION_STABLE"
  },
  {
    id: "02",
    category: "LOGISTICS_SYNC",
    title: "Predictive Asset Routing",
    desc: "Optimizing multi-modal strategy for global supply chains. Real-time forecasting of demand surges and logistical bottlenecks ensures 100% hardware utilization across all distribution nodes.",
    img: "/pics/usecases/Predictive Asset Routing.png",
    metrics: ["30% IDLE REDUCTION", "GPU ACCELERATED", "ROUTE_OPTIMIZED"],
    icon: <Box className="w-5 h-5" />,
    status: "ACTIVE_DEPLOIMENT"
  },
  {
    id: "03",
    category: "CYBER_DEFENSE",
    title: "Zero-Day Response",
    desc: "Deploying autonomous threat mitigation at the edge. Deep packet inspection combined with proprietary neural weights identifies zero-day vulnerabilities before they penetrate the internal core.",
    img: "/pics/usecases/Zero-Day Response.png",
    metrics: ["0.2S RESPONSE", "THREAT_MITIGATED", "DEEP_LEARNING"],
    icon: <Target className="w-5 h-5" />,
    status: "SECURE_PROTOCOL"
  },
  {
    id: "04",
    category: "INDUSTRIAL_AI",
    title: "Grid Grid Resilience",
    desc: "Dynamic load balancing and predictive maintenance for high-voltage energy networks. Our models prevent critical failures by sensing micro-fluctuations in grid frequency 48 hours in advance.",
    img: "/pics/usecases/Grid Grid Resilience.png",
    metrics: ["15% EFFICIENCY", "FAILURE_DEFENSE", "MULTI_INGESTION"],
    icon: <Zap className="w-5 h-5" />,
    status: "SYNC_COMPLETE"
  }
];

const UseCasesSection = () => {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });
  const bgY = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="use-cases" ref={containerRef} className="bg-[#050505] relative overflow-hidden py-24 md:py-32 px-6">
      {/* Tactical Background Layer */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none gpu-accelerated">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-orange-600/10 blur-[200px] rounded-full" />
      </motion.div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Advanced Header - Branded to Nexoer */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-orange-600" />
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-orange-600 font-black tracking-[0.5em] uppercase">FIELD_DEPLOYMENT_REPORTS</span>
                <span className="font-mono text-[7px] text-white/20 font-black tracking-[0.3em] mt-1 uppercase">ARCHIVE_ACCESS: 0x882_GRANTED</span>
              </div>
            </div>
            <h2 className="text-3xl md:text-8xl font-black text-white uppercase tracking-tight leading-[0.85] mb-4">
              Use<br />
              <span className="text-orange-600">Cases</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:text-right max-w-sm"
          >
            <p className="text-[11px] text-white/30 font-black uppercase tracking-tight leading-loose border-l lg:border-l-0 lg:border-r border-orange-600/30 pl-6 lg:pl-0 lg:pr-6 py-2">
              REAL-WORLD INTELLIGENCE ARCHITECTURES DEPLOYED ACROSS MISSION-CRITICAL ENTERPRISE INFRASTRUCTURE.
            </p>
          </motion.div>
        </div>

        {/* Global Navigation Hub */}
        <div className="flex flex-wrap gap-2 md:gap-4 mb-16 overflow-x-auto no-scrollbar pb-4 border-b border-white/5">
          {useCases.map((uc, i) => (
            <button
              key={uc.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-3 px-6 py-4 rounded-sm transition-all duration-300 relative group shrink-0 ${
                active === i 
                ? "bg-orange-600/10 border border-orange-600/40" 
                : "bg-white/[0.02] border border-white/5 hover:border-white/10"
              }`}
            >
              <div className={`p-1.5 rounded-sm transition-colors ${active === i ? "text-orange-600" : "text-white/20"}`}>
                {uc.icon}
              </div>
              <div className="flex flex-col items-start">
                <span className={`font-mono text-[8px] font-black uppercase tracking-widest ${active === i ? "text-orange-600" : "text-white/20"}`}>
                  PROTOCOL_{uc.id}
                </span>
                <span className={`text-[10px] font-black uppercase tracking-tighter ${active === i ? "text-white" : "text-white/40"}`}>
                  {uc.category}
                </span>
              </div>
              {active === i && (
                <motion.div layoutId="activeTab" className="absolute -bottom-[1px] left-0 right-0 h-px bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.8)]" />
              )}
            </button>
          ))}
        </div>

        {/* Advanced Use Case Module */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(20px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/5 bg-[#0a0a0a]/50 backdrop-blur-xl relative overflow-hidden group gpu-accelerated"
          >
            {/* Visual HUD Module - Left */}
            <div className="lg:col-span-7 relative h-[300px] md:h-[400px] lg:h-[650px] overflow-hidden">
               <div className="absolute inset-0 z-10 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="bg-black/60 border border-white/10 p-2 rounded-sm flex items-center gap-3 gpu-accelerated">
                       <Activity className="w-4 h-4 text-orange-600 animate-pulse" />
                       <span className="font-mono text-[9px] text-white font-black tracking-widest uppercase">LIVE_TELEMETRY_STREAM</span>
                    </div>
                    <div className="bg-orange-600 text-white px-3 py-1 font-mono text-[9px] font-black tracking-[0.2em]">
                       {useCases[active].status}
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between">
                     <div className="flex flex-col gap-2">
                        <div className="h-1 w-24 bg-white/20 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }} 
                             animate={{ width: "100%" }} 
                             transition={{ duration: 2, repeat: Infinity }} 
                             className="h-full bg-orange-600" 
                           />
                        </div>
                        <span className="font-mono text-[7px] text-white/40 uppercase tracking-[0.4em]">SYNCING_LAYER_0x99A</span>
                     </div>
                  </div>
               </div>
               
               {/* Advanced Image Mask & Parallax */}
               <motion.div 
                 initial={{ scale: 1.1 }} 
                 animate={{ scale: 1 }} 
                 transition={{ duration: 1.5 }}
                 className="absolute inset-0"
               >
                 <img 
                   src={useCases[active].img} 
                   alt={useCases[active].title} 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                 <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent,rgba(0,0,0,0.8))]" />
               </motion.div>
               
               {/* Interactive Scanline */}
               <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                 <div className="absolute inset-x-0 h-[2px] bg-orange-600/20 shadow-[0_0_15px_rgba(234,88,12,0.3)] animate-scanline" />
               </div>
            </div>

            {/* Comprehensive Content Module - Right */}
            {/* Comprehensive Content Module - Right */}
            <div className="lg:col-span-5 p-6 md:p-16 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/5">
              <div className="relative mb-8">
                 <span className="font-mono text-[10px] text-orange-600 font-black tracking-[0.5em] mb-4 block uppercase underline decoration-orange-600/30 underline-offset-8">
                   MISSION_OVERVIEW
                 </span>
                 <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none uppercase tracking-tighter mb-8">
                   {useCases[active].title}
                 </h3>
                 <p className="text-[12px] md:text-[14px] text-white/50 font-medium leading-relaxed uppercase tracking-tight mb-12 border-l-2 border-white/5 pl-6">
                   {useCases[active].desc}
                 </p>
              </div>

              <div className="space-y-4 mb-12">
                <span className="font-mono text-[9px] text-white/30 font-black uppercase tracking-[0.4em] block mb-4">CRITICAL_METRICS</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {useCases[active].metrics.map((metric, i) => (
                    <div key={i} className="bg-white/[0.03] border border-white/5 p-4 flex items-center gap-4 group/metric hover:border-orange-600/30 transition-all">
                       <div className="w-1.5 h-1.5 bg-orange-600 rounded-full group-hover/metric:animate-ping" />
                       <span className="font-mono text-[10px] text-white font-black uppercase tracking-widest">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>


            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative Bottom Artifacts */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-12 opacity-20 z-10 pointer-events-none">
         <div className="flex flex-col gap-1 items-center">
            <span className="font-mono text-[7px] text-white font-black tracking-widest">DEPLOY_STABILITY</span>
            <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
               <div className="w-[88%] h-full bg-orange-600" />
            </div>
         </div>
         <div className="w-[2px] h-8 bg-white/10" />
         <div className="flex flex-col gap-1 items-center">
            <span className="font-mono text-[7px] text-white font-black tracking-widest">SYSTEM_VERSION</span>
            <span className="font-mono text-[9px] text-orange-600 font-black uppercase">v9.4.2_LATEST</span>
         </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
