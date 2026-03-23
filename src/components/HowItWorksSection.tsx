import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Target, Cpu, Activity, Globe } from "lucide-react";
const steps = [
  {
    num: "01",
    label: "PHASE_DETECTION",
    title: "Intelligence Discovery",
    desc: "We perform a deep-scan of existing enterprise telemetry, identifying latent neural opportunities and mapping heterogeneous data clusters to strategic business objectives.",
    img: "/pics/System_Integration Architecture/Intelligence Discovery.png",
    icon: <Target className="w-4 h-4" />
  },
  {
    num: "02",
    label: "PHASE_INGESTION",
    title: "Neural Pipeline Sync",
    desc: "Autonomous ETL architectures normalize high-velocity streams into unified neural formats, ensuring sub-millisecond edge latency for real-time model ingestion and processing.",
    img: "/pics/System_Integration Architecture/Neural Pipeline Sync.png",
    icon: <Activity className="w-4 h-4" />
  },
  {
    num: "03",
    label: "PHASE_OPTIMIZATION",
    title: "Tensor Weight Tuning",
    desc: "Deploying H100 GPU clusters to parallelize model weight refinement. We optimize neural weights for peak performance across diverse edge hardware configurations.",
    img: "/pics/System_Integration Architecture/Tensor Weight Tuning.png",
    icon: <Cpu className="w-4 h-4" />
  },
  {
    num: "04",
    label: "PHASE_DEPLOYMENT",
    title: "Strategic Edge Relay",
    desc: "Activation of mission-critical predictive workflows. Our global relay nodes ensure secure, encrypted, and ultra-fast intelligence distribution to every enterprise touchpoint.",
    img: "/pics/System_Integration Architecture/Strategic Edge Relay.png",
    icon: <Globe className="w-4 h-4" />
  },
];

interface StepCardProps {
  step: typeof steps[0];
  index: number;
  isMobile: boolean;
  progress: MotionValue<number>;
}

const StepCard = ({ step, index, isMobile, progress }: StepCardProps) => {
  // Create staggered parallax effect for each card
  const cardYPos = useTransform(progress, [0, 1], [isMobile ? 0 : 50 + (index * 20), isMobile ? 0 : -50 - (index * 20)]);

  return (
    <motion.div
      style={!isMobile ? { y: cardYPos } : {}}
      initial={{ opacity: 0, y: 30, x: isMobile ? 20 : 0 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: isMobile ? 0.1 : index * 0.15, duration: 0.8, type: "spring" }}
      className={`flex flex-col gap-6 md:gap-8 group pl-10 md:pl-0 ${!isMobile && (index % 2 === 0 ? "md:mt-[-120px] lg:mt-[-180px]" : "md:mt-[120px] lg:mt-[180px]")}`}
    >
      {/* Visual Module: Parallax Image Container */}
      <div className="relative w-full max-w-[200px] md:max-w-[240px] mx-auto group">
        <div className="absolute -inset-2 bg-orange-600/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />

        <div className="relative aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-[#0a0a09] border border-white/5 group-hover:border-orange-600/40 transition-all duration-500 shadow-xl overflow-hidden will-change-transform">
          {/* Parallax Image per card */}
          <img
            src={step.img}
            alt={step.title}
            className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-110 group-hover:scale-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

          {/* Technical Layer Overlay */}
          <div className="absolute inset-0 p-5 md:p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="font-mono text-[8px] md:text-[9px] text-orange-500 font-bold tracking-widest">{step.label}</span>
              <div className="text-white/20 group-hover:text-orange-500 transition-colors">
                {step.icon}
              </div>
            </div>
            <span className="text-5xl md:text-6xl font-black text-white tracking-tighter opacity-15 group-hover:opacity-100 transition-opacity transform group-hover:-translate-y-2 duration-300">{step.num}</span>
          </div>
        </div>
      </div>

      {/* Comprehensive Content Block */}
      <div className="text-left px-0 md:px-4 md:text-center relative">
        <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-3 md:mb-4 group-hover:text-orange-500 transition-colors">
          {step.title}
        </h3>
        <div className="hidden md:block w-8 h-px bg-white/10 mb-4 mx-auto group-hover:w-16 group-hover:bg-orange-600 transition-all duration-500" />
        <p className="text-[11px] md:text-[11px] text-white/40 font-medium uppercase tracking-tight leading-relaxed max-w-[280px] md:max-w-[240px] md:mx-auto group-hover:text-white/70 transition-colors">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
};

const HowItWorksSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20, mass: 0.5 });

  const xPath = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const yPath = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, -100, 100, -100, 0]);
  const rotatePath = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, -20, 20, -20, 0]);
  
  const bgY = useTransform(smoothProgress, [0, 1], ["-20%", "20%"]);
  const watermarkY = useTransform(smoothProgress, [0, 1], ["-30%", "30%"]);
  const mobileTimelineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how-it-works" ref={containerRef} className="pt-24 md:pt-48 pb-0 bg-[#050505] relative overflow-hidden">
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-x-0 -top-[50%] -bottom-[50%] opacity-[0.03] pointer-events-none will-change-transform"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </motion.div>

      <motion.div 
        style={{ y: watermarkY }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none will-change-transform"
      >
        <h2 className="text-[7rem] md:text-[35rem] font-black text-transparent opacity-[0.02] tracking-tighter" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>
          SYSTEM
        </h2>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-12 md:mb-64">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-2xl relative z-20"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="w-8 md:w-12 h-px bg-orange-600/50" />
              <span className="font-mono text-[9px] md:text-[10px] text-orange-600 font-black tracking-[0.5em] uppercase">MODULAR_DEPLOYMENT_PROTOCOLS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-8xl font-black text-white leading-[0.9] md:leading-[0.8] tracking-tight uppercase mb-4 md:mb-8">
              System_Integration<br />
              <span className="text-orange-600 mt-1 sm:mt-2 block">Architecture</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:text-right max-w-sm relative z-20"
          >
            <p className="text-[10px] md:text-[12px] text-white/30 font-black uppercase tracking-tight leading-loose border-l md:border-l-0 md:border-r border-orange-600/30 pl-4 md:pl-0 md:pr-4 py-1">
              DEPLOYING HETEROGENEOUS INTELLIGENCE ARCHITECTURES REQUIRES A RIGOROUS, MULTI-PHASED INTEGRATION STRATEGY.
            </p>
          </motion.div>
        </div>

        <div className="relative min-h-[auto] md:min-h-[700px] flex items-center md:block flex-col gap-16 py-10 md:py-0">
          {!isMobile && (
            <svg className="hidden md:block absolute inset-x-0 w-full h-[350px] overflow-visible top-1/2 -mt-[175px] gpu-accelerated" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <path
                d="M0,100 C150,0 350,200 500,100 C650,0 850,200 1000,100"
                fill="none"
                stroke="white"
                strokeWidth="1"
                className="opacity-[0.05]"
              />
              <motion.path
                d="M0,100 C150,0 350,200 500,100 C650,0 850,200 1000,100"
                fill="none"
                stroke="url(#pathGradient)"
                strokeWidth="2"
                strokeDasharray="10 20"
                animate={{ strokeDashoffset: [-60, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M0,100 C150,0 350,200 500,100 C650,0 850,200 1000,100"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="100 900"
                animate={{ strokeDashoffset: [-1000, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="opacity-40"
              />
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(234,88,12,0.1)" />
                  <stop offset="50%" stopColor="rgba(234,88,12,0.8)" />
                  <stop offset="100%" stopColor="rgba(234,88,12,0.1)" />
                </linearGradient>
              </defs>
            </svg>
          )}

          {isMobile && (
            <div className="absolute left-[24px] md:hidden top-0 bottom-0 w-[2px] bg-white/5 z-0">
               <motion.div 
                 style={{ height: mobileTimelineHeight }}
                 className="w-full bg-gradient-to-b from-orange-600 to-orange-400 shadow-[0_0_15px_rgba(234,88,12,0.8)]"
               />
            </div>
          )}


          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 lg:gap-12 w-full relative z-30">
            {steps.map((step, i) => (
              <StepCard 
                key={step.num} 
                step={step} 
                index={i} 
                isMobile={isMobile} 
                progress={smoothProgress} 
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hidden md:block absolute right-12 bottom-0 h-40 w-[2px] bg-gradient-to-t from-orange-600/40 to-transparent" />
      <div className="hidden md:block absolute right-12 bottom-44 text-[10px] font-mono text-orange-600 font-black rotate-90 origin-bottom-right tracking-[1em] uppercase opacity-40">
        Nexoer_Deploy_System_v8.0.2
      </div>
    </section>
  );
};

export default HowItWorksSection;
