import { motion } from "framer-motion";
import { Target, Activity, ShieldCheck, Cpu, Database, BarChart3, Binary, Globe } from "lucide-react";

const spring = { type: "spring" as const, duration: 0.8, bounce: 0.2 };

const strategyItems = [
  {
    num: "01",
    label: "Neural Architecture",
    status: "Verified",
    desc: "Deploying high-density neural weights and optimized architecture for real-time telemetry processing.",
    icon: <Cpu className="w-5 h-5" />
  },
  {
    num: "02",
    label: "Edge Deployment",
    status: "Optimized",
    desc: "Decentralized cluster distribution ensuring low-latency execution across global infrastructure relays.",
    icon: <Globe className="w-5 h-5" />
  },
  {
    num: "03",
    label: "Security Protocol",
    status: "Shield_V2",
    desc: "Military-grade encryption layers and automated intrusion detection via GEN-VIII SHIELD nodes.",
    icon: <ShieldCheck className="w-5 h-5" />
  },
];

const StrategySection = () => {
  return (
    <section id="strategy" className="py-24 md:py-32 bg-[#050505] relative overflow-hidden border-t border-white/[0.03]">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.1)_0%,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Left: Strategic Vision Text Units */}
          <div className="flex-1 w-full max-w-xl flex flex-col gap-10 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-4 h-4 text-orange-600" />
                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.5em] uppercase">STRATEGIC_VISION</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none mb-4">
                Predictive<br />
                <span className="text-orange-600">Intelligence</span>
              </h2>
              
              <div className="flex items-center gap-4 mt-6">
                 <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                    <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Precision_Score: 98.4%</span>
                 </div>
                 <div className="px-3 py-1 bg-orange-600/10 border border-orange-600/20 rounded-full">
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">GEN_VIII_NEURAL_NODE</span>
                 </div>
              </div>

              <p className="mt-8 text-white/40 text-[9px] md:text-[10px] font-black uppercase leading-relaxed tracking-widest border-l border-orange-600 pl-4 md:pl-6 max-w-md">
                We deploy neural architectures that transform heterogeneous enterprise telemetry into strategic market dominance.
              </p>
            </motion.div>

            <div className="flex flex-col gap-6">
              {strategyItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: i * 0.1 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-black transition-all group-hover:scale-105">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-black text-white uppercase tracking-tight">{item.label}</h4>
                        <span className="text-[8px] font-black text-orange-600/60 uppercase tracking-widest">STATUS: {item.status}</span>
                    </div>
                    <p className="text-[9px] text-white/20 uppercase font-black leading-tight">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 md:gap-12">
                <div>
                    <span className="block text-2xl md:text-3xl font-black text-white tracking-tighter">230+</span>
                    <span className="block text-[8px] text-white/20 font-black uppercase tracking-widest mt-1">Deployed Projects</span>
                </div>
                <div className="h-10 w-px bg-white/5 hidden md:block" />
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[9px] text-white/60 font-black uppercase">Mission Objective</span>
                    </div>
                    <p className="text-[8px] text-white/30 uppercase font-black leading-tight max-w-[200px]">
                        Technical backbone for elite organizations via real-time visibility.
                    </p>
                </div>
            </div>
          </div>

          {/* Right: Circular Infographic Unit */}
          <div className="flex-1 w-full max-w-[500px] flex items-center justify-end order-1 lg:order-2 mb-12 lg:mb-0">
            <div className="relative w-full aspect-[4/3] md:aspect-square">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full bg-orange-600/10 rounded-r-full blur-3xl opacity-30" />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-[65%] aspect-square bg-[#0a0a09] border border-white/10 rounded-full flex items-center justify-center shadow-2xl z-20 overflow-hidden"
                  >
                    <div className="absolute inset-4 border border-white/5 rounded-full" />
                    <div className="relative text-center px-6">
                      <span className="block font-mono text-[8px] text-white/30 font-black uppercase tracking-[0.3em]">Neural Interface</span>
                      <span className="block text-2xl font-black text-white tracking-tighter uppercase leading-none mt-1">ACTIVE_CORE</span>
                      <span className="block font-mono text-[7px] text-orange-600 font-black mt-2">HUB_SUPPORT_NETWORKS</span>
                    </div>

                    <motion.div
                      animate={{ top: ["-10%", "110%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-x-0 h-px bg-orange-600/30 blur-sm"
                    />
                  </motion.div>

                  {[1, 2, 3, 4].map((item, i) => {
                    const angles = [210, 190, 170, 150];
                    const angle = angles[i];
                    const rad = (angle * Math.PI) / 180;
                    const radius = 45;
                    const x = 50 + radius * Math.cos(rad);
                    const y = 50 + radius * Math.sin(rad);

                    return (
                      <div key={i} className="absolute inset-0 pointer-events-none">
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="absolute w-[12%] aspect-square bg-orange-600 rounded-lg flex items-center justify-center shadow-xl z-30 pointer-events-auto border border-white/10"
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            transform: 'translate(-50%, -50%) rotate(45deg)'
                          }}
                        >
                           <Activity className="w-3 h-3 text-black -rotate-45" />
                        </motion.div>

                        <svg className="absolute inset-0 w-full h-full -z-10 overflow-visible">
                          <motion.line
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 + i * 0.1, duration: 0.8 }}
                            x1={`${x}%`}
                            y1={`${y}%`}
                            x2={`${x - 15}%`}
                            y2={`${y}%`}
                            stroke="rgba(234, 88, 12, 0.4)"
                            strokeWidth="1"
                            strokeDasharray="4 2"
                          />
                        </svg>
                      </div>
                    );
                  })}
                  <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[75%] aspect-square border-r-[20px] border-orange-600/5 rounded-full -z-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
    </section>
  );
};

export default StrategySection;
