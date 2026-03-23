import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroFace from "@/assets/hero-face.png";

const spring = { type: "spring" as const, duration: 0.8, bounce: 0.2 };

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-primary/10 via-transparent to-primary/5 blur-3xl" />
      </div>

      {/* Main Image focal point */}
      <div className="absolute inset-0 z-0 flex items-center justify-end overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-full w-full max-w-7xl gpu-accelerated"
        >
            <img
            src={heroFace}
            alt="NexoerAI Neural Interface"
            fetchPriority="high"
            className="w-full h-full object-cover md:object-contain md:object-right grayscale-[10%] brightness-75 md:brightness-90 saturate-[1.2] opacity-60 md:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-[#0a0a0a]/10 md:from-[#0a0a0a] md:via-[#0a0a0a]/20 md:to-orange-500/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/20 opacity-90" />
        </motion.div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-24 md:pt-16 pb-16 flex flex-col min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start flex-grow pt-4 md:pt-8">
          {/* Left Area: Main Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-[1px] w-8 bg-white/40" />
              <span className="font-sans text-[11px] text-white/50 uppercase tracking-[0.5em] font-medium">InsightCore 2.0</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.3 }}
              className="font-sans text-4xl sm:text-6xl xl:text-7xl font-black text-white leading-[1.1] tracking-tighter mb-8 max-w-6xl uppercase"
            >
              The First<br />
              <span className="text-orange-600">GPU-Accelerated</span><br />
              AI Analytical Platform
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/40 text-[13px] md:text-sm max-w-xl mb-10 leading-relaxed font-medium tracking-tight"
            >
              Nexoer AI InsightCore 2.0 transforms complex business data into actionable intelligence with AI-driven analytics, predictive insights, and performance monitoring.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <motion.a
                href="#solutions"
                whileHover={{ scale: 1.05 }}
                className="w-full sm:w-auto bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-xs transition-all shadow-2xl shadow-orange-600/30 uppercase tracking-widest flex items-center justify-center"
              >
                Explore Features
              </motion.a>
              <motion.a
                href="#intelligence"
                whileHover={{ scale: 1.05 }}
                className="w-full sm:w-auto border border-white/10 text-white px-10 py-4 rounded-full font-bold text-xs hover:bg-white/5 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
              >
                View Platform Demo <ArrowRight className="w-4 h-4 opacity-50" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Area: System Status Header */}
          <div className="lg:col-span-5 flex flex-col items-end gap-10 h-full">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-right flex flex-col items-end gap-1 mb-2"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 bg-orange-600 rounded-full animate-ping" />
                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">NEURAL_DEEP_SCAN</span>
              </div>
              {["Live_Inference", "Cluster_Active", "Sync_Established"].map((tag, i) => (
                <span key={tag} className={`font-sans text-[10px] font-black tracking-[0.3em] ${i === 0 ? "text-white" : "text-white/20"} uppercase`}>{tag}</span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Infinite Marquee based on Reference */}
        <div className="mt-auto pt-24 relative w-[100vw] left-1/2 right-1/2 -ml-[50vw] overflow-hidden -mb-16">
          {/* Top Row: Infrastructure Partners */}
          <div className="bg-[#0a0a0a] py-6 border-y border-white/[0.03] gpu-accelerated overflow-hidden">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-24 whitespace-nowrap"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-24 opacity-30 grayscale brightness-200">
                  <img src="https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg" alt="NVIDIA" className="h-6 object-contain" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg" alt="Azure" className="h-6 object-contain" />
                  <img src="https://huggingface.co/front/assets/huggingface_logo-noborder.svg" alt="HuggingFace" className="h-7 object-contain" />
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center font-black text-black text-[10px]">λ</div>
                    <span className="text-xl font-black text-white tracking-widest uppercase">Lambda</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center text-[8px] font-black">CW</div>
                    <span className="text-xl font-black text-white tracking-widest uppercase">CoreWeave</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom Row: The Big Orange Bar */}
          <div className="bg-orange-600 py-6 md:py-10 gpu-accelerated overflow-hidden">
            <motion.div
              animate={{ x: [-1000, 0] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-12 whitespace-nowrap"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-8 md:gap-12 text-black font-black text-4xl mb-4 md:mb-0 md:text-[10rem] leading-none tracking-tighter">
                  <span>VICTORIOUS.</span>
                  <span>ULTIMA.</span>
                  <span>STAND_OUT.</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Background decoration lines */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent shadow-[0_0_15px_rgba(255,255,255,0.05)]" />
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent shadow-[0_0_15px_rgba(255,255,255,0.05)]" />
    </section>
  );
};

export default HeroSection;
