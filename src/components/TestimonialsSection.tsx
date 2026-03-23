import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, ShieldCheck, Activity, Zap, Terminal, Share2, Target, Cpu } from "lucide-react";

const testimonials = [
  { id: 1, name: "Lewis Herington", role: "Systems Architect", text: "Nexoer has completely revolutionized our songwriting process. It's an invaluable tool for any creative musician pushing the boundaries of AI.", img: "/pics/testimonials/girl1.png" },
  { id: 2, name: "Edward G.", role: "Operations Director – Mid-Sized Enterprise", text: "NexoerAI has significantly improved how we understand our operational data. What used to take days of manual analysis is now delivered in real time with clear insights. The platform doesn’t just show us what is happening—it helps us understand why it is happening and what actions we should take next.", img: "/pics/testimonials/31.png" },
  { id: 3, name: "Rika Shinoda", role: "Global Ops Lead", text: "Strategic orchestration at its finest. We've seen a 40% increase in deployment velocity since shifting our core intelligence to Nexoer platforms.", img: "/pics/testimonials/30.png" },
  { id: 4, name: "Troy J.", role: "Head of Business Intelligence – Technology Company", text: "The shift from traditional dashboards to AI-driven analytical intelligence has been transformative for our team. NexoerAI provides a level of depth and predictive capability that we simply did not have before, enabling us to move from reactive reporting to proactive strategy.", img: "/pics/testimonials/29.png" },
  { id: 5, name: "Evelyn Watts", role: "Creative Director", text: "The aesthetic brilliance combined with the sheer technical power makes this an essential part of our digital transformation strategy.", img: "/pics/testimonials/girl2.png" },
  { id: 6, name: "Kamal R.", role: "CEO – Data-Driven Startup", text: "As a growing company, we needed a solution that could scale with our data and provide meaningful insights without increasing complexity. NexoerAI delivered exactly that. It has become a critical part of our decision-making process and gives us a competitive edge in understanding market and operational trends.", img: "/pics/testimonials/32.png" },
  { id: 7, name: "Daniel M.", role: "Chief Data Officer – Financial Sector", text: "NexoerAI gave us the analytical depth we were missing. The platform surfaces patterns across our entire data estate that would have taken our analysts weeks to identify manually.", img: "/pics/testimonials/33.png" },
  { id: 8, name: "William D.", role: "Enterprise Analytics Manager – Large Organization", text: "NexoerAI integrates seamlessly with our existing systems and provides a centralized intelligence layer across multiple data sources. The ability to monitor performance, detect anomalies, and generate predictive insights in one platform has streamlined our analytics workflow significantly.", img: "/pics/testimonials/34.png" },
  { id: 9, name: "Sofia Rossi", role: "Lead Dev", text: "Robust, scalable, and beautifully engineered. Nexoer's infrastructure is the backbone of our AI-first product ecosystem.", img: "/pics/testimonials/35.png" },
  { id: 10, name: "Nicholas E.", role: "Strategy Lead – SME Sector", text: "The platform has enabled us to transition from intuition-based decisions to data-driven strategies. NexoerAI presents complex analytics in a way that is both accessible and actionable, allowing our leadership team to make faster and more confident decisions.", img: "/pics/testimonials/28.png" }
];

const TestimonialsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" ref={containerRef} className="bg-[#050505] relative overflow-hidden py-12 md:py-24 px-4 md:px-6 border-t border-white/5">
      {/* Precision UI Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#fff_0.5px,transparent_0.5px)] bg-[size:10px_10px]" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Compact Tactical Header */}
        <div className="flex flex-col lg:flex-row items-baseline justify-between gap-8 mb-12">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-orange-600" />
              <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.6em] uppercase">SYSTEM_RELAY_v9.0</span>
            </div>
            <h2 className="text-3xl md:text-7xl font-black text-white leading-[0.85] tracking-tight uppercase">
              CLIENT<br />
              <span className="text-orange-600 relative">FEEDBACK</span>
            </h2>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xs">
            <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em] leading-relaxed border-l-2 border-orange-600/30 pl-4 py-1">
              VALIDATED BY GLOBAL_ARCHITECTS.
            </p>
          </motion.div>
        </div>

        {/* Advanced Command Center Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/5 rounded-[1.5rem] md:rounded-sm overflow-hidden bg-white/[0.01] backdrop-blur-3xl shadow-2xl relative">
          
          {/* Tactical Overlay Elements */}
          <div className="absolute top-4 right-4 flex gap-2 pointer-events-none z-30">
            <div className="w-1.5 h-1.5 bg-orange-600/50 rounded-full animate-pulse" />
            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse [animation-delay:0.5s]" />
          </div>
          <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
            <span className="font-mono text-[7px] text-white/10 uppercase tracking-widest font-black">ENCRYPTED_SIGNAL_STABLE_0xFA</span>
          </div>

          {/* Left Panel: Profile Showcase */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/5 relative bg-white/[0.02]">
            <div className="p-6 md:p-12 flex flex-col h-full justify-between gap-8 md:gap-12">
              <div className="space-y-8">
                <div className="relative inline-block">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                      className="relative w-32 h-32 md:w-48 md:h-48 group"
                    >
                      <div className="absolute inset-0 border border-orange-600/30 rounded-xl md:rounded-[2rem] rotate-3 scale-105 group-hover:rotate-0 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-orange-600/10 blur-2xl rounded-full opacity-50" />
                      <img 
                        src={testimonials[index].img} 
                        alt={testimonials[index].name} 
                        className="w-full h-full object-cover rounded-xl md:rounded-[2rem] relative z-10 grayscale border border-white/10 hover:grayscale-0 transition-all duration-700"
                      />
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Biometric UI tag */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#050505] border border-orange-600/30 px-3 py-1 rounded-sm z-20 whitespace-nowrap">
                    <span className="font-mono text-[8px] text-orange-600 font-black tracking-widest">BIOMETRIC_ID_{testimonials[index].id}</span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <h3 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none mb-2">
                      {testimonials[index].name}
                    </h3>
                    <p className="font-mono text-[10px] text-orange-600 font-bold tracking-[0.4em] uppercase">
                      {testimonials[index].role}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation HUD */}
              <div className="flex items-center gap-6">
                <div className="flex gap-2">
                  <button onClick={prev} className="w-8 md:w-10 h-8 md:h-10 border border-white/5 bg-white/[0.03] flex items-center justify-center text-white/20 hover:text-orange-600 hover:border-orange-600/30 transition-all group active:scale-95">
                    <ChevronLeft className="w-4 md:w-5 h-4 md:h-5 group-hover:-translate-x-1 transition-transform" />
                  </button>
                  <button onClick={next} className="w-8 md:w-10 h-8 md:h-10 border border-white/5 bg-white/[0.03] flex items-center justify-center text-white/20 hover:text-orange-600 hover:border-orange-600/30 transition-all group active:scale-95">
                    <ChevronRight className="w-4 md:w-5 h-4 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                <div className="flex-1 h-[1px] bg-white/5 relative">
                  <motion.div 
                    className="absolute inset-y-0 left-0 bg-orange-600 h-[1.5px]"
                    animate={{ width: `${((index + 1) / testimonials.length) * 100}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-white/20 font-black">
                  {String(index + 1).padStart(2, '0')}/{testimonials.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Narrative & Data */}
          <div className="lg:col-span-7 bg-[#0a0a0a]/50 relative flex flex-col">
            {/* Visual Scanline Effect */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-white/[0.02] animate-scanline z-20 pointer-events-none" />
            
            <div className="p-6 md:p-10 flex-1 flex flex-col justify-center relative overflow-hidden">
               <Quote className="absolute top-6 md:top-12 left-6 md:left-12 w-16 md:w-24 h-16 md:h-24 text-orange-600/[0.03] pointer-events-none" />
               
               <AnimatePresence mode="wait">
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                   animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                   exit={{ opacity: 0, filter: "blur(10px)", y: -10 }}
                   transition={{ duration: 0.5 }}
                   className="relative z-10"
                 >
                   <p className="text-sm md:text-lg text-white font-medium leading-relaxed max-w-2xl tracking-tight mb-8">
                     "{testimonials[index].text}"
                   </p>

                   {/* Sub-Metadata Grid */}
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/5 pt-12">
                      <div className="space-y-1">
                        <span className="font-mono text-[8px] text-white/20 block uppercase font-black">Verification_Hash</span>
                        <span className="text-white/60 font-mono text-[10px] uppercase">0xAF_77_219</span>
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[8px] text-white/20 block uppercase font-black">Neural_Sync_Rate</span>
                        <div className="flex items-center gap-2">
                           <div className="w-3 h-3 bg-orange-600 rounded-sm" />
                           <span className="text-orange-600 font-black text-xs uppercase tracking-widest">Valid</span>
                        </div>
                      </div>
                      <div className="hidden md:block space-y-1">
                        <span className="font-mono text-[8px] text-white/20 block uppercase font-black">Interface_Protocol</span>
                        <div className="flex items-center gap-2">
                           <Terminal className="w-3 h-3 text-white/20" />
                           <span className="text-white/40 font-mono text-[9px] uppercase">Nexoer_V9</span>
                        </div>
                      </div>
                   </div>
                 </motion.div>
               </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Global Node Navigation - Advanced Nodes */}
        <div className="flex justify-center gap-2 mt-12 pb-8 overflow-x-auto no-scrollbar">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-300 rounded-full relative group shrink-0 ${
                index === i ? 'w-12 bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)]' : 'w-3 bg-white/10 hover:bg-white/20'
              }`}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-mono text-[8px] text-white/30">{String(i + 1).padStart(2, '0')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
