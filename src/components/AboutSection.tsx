import { motion } from "framer-motion";
import { ArrowRight, Globe, Star, Shield, Target, Zap } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const spring = { type: "spring" as const, duration: 0.8, bounce: 0.2 };

const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">

          {/* Card 1: Functional Demo Intelligence Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="flex-1 w-full bg-[#0d0d0c] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col min-h-[auto] md:min-h-[600px] border border-white/[0.04] relative mt-0 md:mt-24 shadow-2xl overflow-hidden"
          >
            {/* Scanline overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.015)_50%)] bg-[size:100%_4px] pointer-events-none z-0 opacity-40" />

            <div className="relative z-10 flex flex-col h-full gap-5">

              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="w-3 h-3 text-orange-600" />
                    <span className="text-white/20 font-black text-[8px] uppercase tracking-[0.4em]">Strategic_Vision</span>
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">
                    PREDICTIVE<br /><span className="text-orange-600">CORE_VISION</span>
                  </h3>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="font-mono text-[7px] text-green-400 font-black tracking-widest uppercase">LIVE</span>
                  </div>
                  <span className="font-mono text-[7px] text-white/20 uppercase tracking-widest">UNIT_CLASS</span>
                  <span className="font-mono text-[9px] text-orange-600 font-black">GEN_VIII</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-[10px] text-white/40 font-black uppercase tracking-tight leading-relaxed border-l-2 border-orange-600/30 pl-3">
                We deploy neural architectures that transform heterogeneous enterprise telemetry into strategic market dominance.
              </p>

              {/* Mini demo chart */}
              <div className="bg-black/30 border border-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[8px] text-white/30 uppercase tracking-widest font-black">INSIGHT_STREAM</span>
                  <span className="font-mono text-[8px] text-orange-600 font-black uppercase animate-pulse">● ACTIVE</span>
                </div>
                <div className="flex items-end gap-1 h-16">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 98].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
                      className={`flex-1 rounded-sm ${i === 11 ? "bg-orange-600" : "bg-orange-600/30"}`}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  <span className="font-mono text-[7px] text-white/10 uppercase">T-12H</span>
                  <span className="font-mono text-[7px] text-white/10 uppercase">NOW</span>
                </div>
              </div>

              {/* Separator */}
              <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] text-center border-y border-white/[0.04] py-2">
                Beyond Simple Visualization · Driving Intelligent Insights
              </p>

              {/* Performance & Security bars */}
              <div className="space-y-3">
                {[
                  { label: "PERFORMANCE", val: 94, color: "bg-orange-600" },
                  { label: "SECURITY", val: 99, color: "bg-green-500" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-[8px] text-white/40 font-black uppercase tracking-widest">{item.label}</span>
                      <span className="font-mono text-[8px] text-white/60 font-black">{item.val}%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 + i * 0.2, ease: "easeOut" }}
                        className={`h-full ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom metric */}
              <div className="mt-auto flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-xl p-4">
                <div>
                  <span className="block font-mono text-[8px] text-white/20 font-black uppercase tracking-widest mb-1">Precision_Score</span>
                  <span className="text-3xl font-black text-white tracking-tighter">98.4<span className="text-orange-600 text-xl">%</span></span>
                </div>
                <a href="#solutions" className="flex items-center gap-2 text-[8px] font-black text-orange-600 uppercase tracking-widest hover:text-white transition-colors">
                  Explore <ArrowRight className="w-3 h-3" />
                </a>
              </div>

            </div>

            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-orange-600/[0.02] to-transparent pointer-events-none" />
          </motion.div>

          {/* Card 2: The Core Headset (Higher/Centered Focal Point) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.1 }}
            className="flex-[1.2] w-full bg-[#0d0d0c] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden flex flex-col min-h-[500px] md:min-h-[750px] border border-orange-600/10 shadow-[0_0_100px_rgba(234,88,12,0.1)] relative z-20"
          >
            <div className="absolute top-8 md:top-12 left-0 w-full px-8 md:px-12 z-20 flex justify-between items-start">
              <div>
                <div className="w-10 h-10 mb-4 bg-white/[0.02] border border-white/10 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">NEXOER<span className="text-orange-600">AI</span></h2>
              </div>
              <div className="text-right">
                <span className="block font-mono text-[8px] text-white/30 uppercase tracking-[0.5em] font-black">ACTIVE_CORE</span>
                <span className="block font-mono text-[9px] text-orange-600 font-black mt-1">GEN_VIII_NEURAL_NODE</span>
              </div>
            </div>

            <img
              src="/pics/NEXOERAI.png"
              alt="NexoerAI Neural Node"
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.5] hover:grayscale-0 hover:brightness-100 transition-all duration-1000 scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-orange-600/30 via-transparent to-black/80 pointer-events-none" />

            <div className="absolute bottom-6 md:bottom-12 left-0 w-full px-6 md:px-12 z-20">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] flex-1 bg-white/20" />
                <span className="text-[8px] md:text-[9px] text-white/40 font-black uppercase tracking-[0.4em] md:tracking-[0.8em]">Operational_Status</span>
                <div className="h-[1px] flex-1 bg-white/20" />
              </div>
              <div className="flex justify-between items-center bg-black/40 backdrop-blur-xl p-4 md:p-6 rounded-2xl border border-white/5">
                <div className="flex gap-2 md:gap-4">
                  {[84, 91, 76].map((p, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="text-[6px] md:text-[7px] text-white/20 font-black uppercase">SYNC_{i}</span>
                      <div className="w-10 md:w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-600" style={{ width: `${p}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-orange-600 font-black animate-pulse">ESTABLISHED</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Mission & About (Lower) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.2 }}
            className="flex-1 w-full bg-[#0d0d0c] rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 flex flex-col min-h-[auto] md:min-h-[600px] border border-white/[0.04] relative mt-0 md:mt-24 shadow-2xl"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/30">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="font-mono text-[8px] text-white/10 uppercase tracking-[0.4em] font-black leading-tight">HUB_SUPPORT_NETWORKS<br />GLOBAL_CLUSTER_ACTIVE</span>
              </div>

              <h3 className="text-4xl font-black text-white tracking-tighter uppercase mb-6 leading-none">
                Mission<br />Objective
              </h3>

              <p className="text-[12px] text-white/40 font-black uppercase tracking-tight leading-relaxed mb-10">
                To provide the technical backbone for elite organizations to remain competitive through real-time visibility and predictive trend detection.
              </p>

              <div className="flex flex-col gap-4 mb-12">
                {[
                  { label: "Neural Architecture", val: "Verified" },
                  { label: "Edge Deployment", val: "Optimized" },
                  { label: "Security Protocol", val: "Shield_V2" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/[0.03]">
                    <span className="font-mono text-[8px] text-white/60 uppercase font-black uppercase">{item.label}</span>
                    <span className="font-mono text-[8px] text-orange-600 font-black">{item.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <div className="flex flex-col gap-2">
                  <span className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-none">
                    <AnimatedCounter target={230} suffix="+" />
                  </span>
                  <div className="flex items-center gap-2">
                    <Shield className="w-3 h-3 text-orange-600" />
                    <span className="font-mono text-[8px] text-white/20 uppercase tracking-[0.2em] font-black">Successfully Deployed Projects</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(circle_at_bottom,rgba(234,88,12,0.03)_0%,transparent_70%)] pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
