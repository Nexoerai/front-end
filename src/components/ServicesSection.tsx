import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Target, Cpu, Activity, Globe, BarChart3, Binary, ShieldCheck, Microscope, Terminal, Crosshair, Network, Zap } from "lucide-react";
const capabilities = [
  {
    num: "01",
    title: "NEURAL ANALYTICS",
    subtitle: "DATA_LAYER_DECODE",
    desc: "Predictive recognition layers trained on high-velocity enterprise streams. We decode latent patterns before they manifest as critical market shifts.",
    img: "/pics/Aineuralsolutions/NEURAL ANALYTICS.png",
    icon: <BarChart3 className="w-5 h-5" />,
    color: "from-orange-500/40",
    tags: ["GEN_AI", "TELEMETRY", "EDGE"],
    metric: "99.8%",
    latency: "0.12ms"
  },
  {
    num: "02",
    title: "PREDICTIVE ENGINES",
    subtitle: "SIGNAL_SYNC_V4",
    desc: "Autonomous ETL architectures normalize high-velocity streams into unified neural formats, providing sub-millisecond edge latency for real-time inference.",
    img: "/pics/Aineuralsolutions/PREDICTIVE ENGINES.png",
    icon: <Activity className="w-5 h-5" />,
    color: "from-orange-500/40",
    tags: ["RT_ETL", "DYNAMIC", "SIGNAL"],
    metric: "94.2%",
    latency: "0.42ms"
  },
  {
    num: "03",
    title: "H100 COMPUTE OPS",
    subtitle: "NODE_CLUSTER_SYNC",
    desc: "Deploying high-density GPU clusters to parallelize model weight refinement. Orchestrated environments optimized for peak performance across edge hardware.",
    img: "/pics/Aineuralsolutions/H100 COMPUTE OPS.png",
    icon: <Cpu className="w-5 h-5" />,
    color: "from-orange-500/40",
    tags: ["H100", "TENSOR", "OPS"],
    metric: "100.0%",
    latency: "0.08ms"
  },
  {
    num: "04",
    title: "INTELLIGENCE HUB",
    subtitle: "RELAY_PROTOCOL",
    desc: "Unified mission-critical command interfaces. Our global relay nodes ensure secure, encrypted, and ultra-fast intelligence distribution to every enterprise touchpoint.",
    img: "/pics/Aineuralsolutions/INTELLIGENCE HUB.png",
    icon: <Globe className="w-5 h-5" />,
    color: "from-orange-500/40",
    tags: ["RELAY", "SECURE", "UX"],
    metric: "98.5%",
    latency: "0.22ms"
  }
];

const ServicesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const watermarkX = useTransform(smoothProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section id="solutions" ref={containerRef} className="pt-0 pb-24 md:pb-32 bg-[#050505] relative overflow-hidden">
      {/* Precision UI Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:128px_128px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="w-8 h-[2px] bg-orange-600" />
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.6em] uppercase">SYSTEM_CAPABILITIES_V1.0</span>
                <span className="font-mono text-[7px] text-white/20 font-black tracking-[0.4em] uppercase">ACCESS_PROTOCOL_ENCRYPTED</span>
              </div>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[0.85] tracking-tight uppercase">
              AI_NEURAL<br />
              <span className="text-white relative inline-block">
                SOLUTIONS
                <div className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-1 md:h-2 bg-orange-600/30 blur-sm" />
                <div className="absolute -bottom-2 md:-bottom-4 left-0 w-1/3 h-1 md:h-2 bg-orange-600" />
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:text-right max-w-sm w-full"
          >
            <div className="bg-white/[0.02] border border-white/5 p-5 md:p-6 rounded-sm relative group overflow-hidden gpu-accelerated">
               <div className="absolute top-0 right-0 w-1 h-full bg-orange-600 opacity-20 group-hover:opacity-100 transition-opacity" />
               <p className="text-[11px] text-white/40 font-black uppercase tracking-wider leading-relaxed">
                DEPLOYING HETEROGENEOUS INTELLIGENCE ARCHITECTURES REQUIRES A RIGOROUS, MULTI-PHASED INTEGRATION STRATEGY ENFORCED BY AUTONOMOUS AGENTS.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Advanced Layout - Fixed Image Sizes, Advanced HUD UI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-white/5 relative">
          
          {/* List Navigation - Left side */}
          <div className="lg:col-span-5 space-y-3">
            {capabilities.map((item, idx) => (
              <div
                key={item.num}
                onMouseEnter={() => !isMobile && setActiveIdx(idx)}
                onClick={() => isMobile && setActiveIdx(idx)}
                className={`group relative cursor-pointer p-6 md:p-8 transition-all duration-300 ${
                  activeIdx === idx 
                  ? 'bg-white/[0.03] border-l-2 border-orange-600' 
                  : 'bg-transparent border-l-2 border-transparent opacity-30 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <span className={`font-mono text-[10px] font-black ${activeIdx === idx ? 'text-orange-600' : 'text-white/20'}`}>
                      {item.num}
                    </span>
                    <h3 className={`text-2xl font-black tracking-tighter uppercase transition-all ${activeIdx === idx ? 'text-white scale-105 origin-left' : 'text-white/40'}`}>
                      {item.title}
                    </h3>
                  </div>
                  {activeIdx === idx && (
                    <motion.div layoutId="arrow" initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                      <Zap className="w-4 h-4 text-orange-600 animate-pulse" />
                    </motion.div>
                  )}
                </div>
                
                <AnimatePresence>
                  {activeIdx === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 flex items-center gap-3">
                        <span className="font-mono text-[8px] text-orange-600 px-2 py-0.5 border border-orange-600/30 rounded-full font-black animate-pulse">{item.subtitle}</span>
                        <div className="flex-1 h-px bg-white/5" />
                      </div>
                      <p className="mt-4 text-[11px] text-white/50 font-medium leading-relaxed uppercase tracking-tight">
                        {item.desc}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map(tag => (
                          <span key={tag} className="text-[8px] font-mono bg-white/5 text-white/30 px-2 py-1 border border-white/5 uppercase">
                            /{tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Advanced Visual Component - Right side */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full max-w-4xl mx-auto">
              
              {/* Outer Glow Perimeter */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600/40 to-blue-600/20 opacity-5 blur-2xl" />
              
              {/* Main Container - Fixed Proportions */}
              <div className="relative w-full h-full bg-[#0d0d0d] rounded-sm border border-white/5 overflow-hidden shadow-2xl group/display">
                
                {/* Visual Content Stack */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIdx}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <img 
                      src={capabilities[activeIdx].img} 
                      alt={capabilities[activeIdx].title} 
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-tr ${capabilities[activeIdx].color} to-transparent mix-blend-overlay opacity-60`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-[#0d0d0d]/40" />
                  </motion.div>
                </AnimatePresence>

                {/* Cybernetic HUD Overlays */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none z-20">
                  
                  {/* Top HUD Bar */}
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                      <div className="flex gap-1 h-1">
                        {[1, 2, 3, 4, 5].map(i => (
                          <div key={i} className={`w-6 ${idx_to_bool[activeIdx][i-1] ? 'bg-orange-600' : 'bg-white/10'}`} />
                        ))}
                      </div>
                      <span className="font-mono text-[8px] text-white/30 font-black tracking-widest uppercase">NODE_ACTIVE: {capabilities[activeIdx].num}</span>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                       <div className="bg-orange-600/10 border border-orange-600/30 px-3 py-1 rounded-sm">
                          <span className="font-mono text-[9px] text-orange-600 font-black">ENCRYPTED_FEED_LIVE</span>
                       </div>
                       <Crosshair className="w-5 h-5 text-white/10 rotate-45" />
                    </div>
                  </div>

                  {/* Dynamic Technical Data HUD */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-black/60 backdrop-blur-md border border-white/5 p-4 rounded-sm">
                      <span className="font-mono text-[7px] text-orange-600 block mb-1 font-black underline decoration-orange-600/30 underline-offset-4">INFERENCE_RATE</span>
                      <motion.span 
                        key={`m1-${activeIdx}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-white font-black text-xl tracking-tighter"
                      >
                        {capabilities[activeIdx].metric}
                      </motion.span>
                    </div>
                    <div className="bg-black/60 backdrop-blur-md border border-white/5 p-4 rounded-sm">
                      <span className="font-mono text-[7px] text-orange-600 block mb-1 font-black underline decoration-orange-600/30 underline-offset-4">LATENCY_P99</span>
                      <motion.span 
                        key={`m2-${activeIdx}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-white font-black text-xl tracking-tighter"
                      >
                        {capabilities[activeIdx].latency}
                      </motion.span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 col-span-2">
                      <div className="bg-orange-600/10 border border-orange-600/20 p-4 flex flex-col justify-center">
                        <div className="h-1 w-full bg-white/5 mb-2 relative overflow-hidden">
                          <motion.div 
                            className="absolute h-full bg-orange-600"
                            initial={{ width: "0%" }}
                            animate={{ width: "70%" }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                        <span className="font-mono text-[7px] text-white/40 block font-black">SYNC_STABILITY_V8</span>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-4 flex items-center justify-center">
                         <Terminal className="text-white/20 w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Tech Borders */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/20" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/20" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20" />
              </div>

              {/* External Floating Elements */}
              <div className="absolute -left-12 bottom-12 hidden lg:flex flex-col gap-4 text-white/5 font-mono text-[8px] transform -rotate-90 origin-left">
                <span>0xAF_SYSTEM_RECOVERY_MODE</span>
                <span>PACKET_S_DECODE_STABLE_001</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Extreme Parallax Watermark Background - Movement on X axis for more advanced feel */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute bottom-8 left-0 opacity-[0.02] select-none pointer-events-none whitespace-nowrap gpu-accelerated"
      >
        <span className="text-[12rem] md:text-[20rem] font-black leading-none text-white tracking-tighter uppercase font-mono">NEURAL_INFRASTRUCTURE_GEN_ACTIVE_SYNC</span>
      </motion.div>
    </section>
  );
};

// Helper for top bar decorative dots
const idx_to_bool = [
  [true, true, false, false, false],
  [false, true, true, false, false],
  [false, false, true, true, false],
  [false, false, false, true, true]
];

export default ServicesSection;
