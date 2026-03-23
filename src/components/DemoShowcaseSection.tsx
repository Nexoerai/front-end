import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Activity, Database, Zap, Binary, ChevronRight, BarChart3, ShieldCheck, Globe } from "lucide-react";

const DemoShowcaseSection = () => {
    const [activeTab, setActiveTab ] = useState("analysis");
    const [processLog, setProcessLog] = useState<string[]>([]);

    const logs = [
        "INITIALIZING_NEURAL_PIPELINE...",
        "CONNECTING_HETEROGENEOUS_SOURCES...",
        "DATA_NORMALIZATION_SUCCESS_0xFA",
        "ANALYZING_MARKET_TREND_PATTERNS...",
        "PREDICTIVE_SYNC_ESTABLISHED...",
        "GENERATING_ALPHA_STRATEGY_NODE...",
        "NEURAL_WEIGHTS_CALIBRATED_98.4%",
        "OPTIMIZING_ENTERPRISE_TELEMETRY..."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setProcessLog(prev => {
                const next = logs[Math.floor(Math.random() * logs.length)];
                return [next, ...prev.slice(0, 5)];
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const features = [
        { icon: <Database />, title: "DATA_AGGREGATION", desc: "Collects raw datasets from multiple integrated business systems via secure API relays." },
        { icon: <Binary />, title: "NEURAL_PROCESSING", desc: "Analyzes complex datasets using specialized GEN-VIII AI algorithms for pattern extraction." },
        { icon: <Activity />, title: "TREND_IDENTIFICATION", desc: "Identifies micro and macro performance trends with 98.4% precision accuracy." },
        { icon: <BarChart3 />, title: "AUTOMATED_REPORTING", desc: "Generates real-time analytics dashboards and comprehensive strategic insights." }
    ];

    return (
        <section id="demo" className="py-24 relative overflow-hidden bg-[#050505] border-t border-white/5">
            {/* Background Architecture */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/4 h-2/3 bg-orange-600/[0.03] blur-[100px] pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    
                    {/* Left Intelligence Panel */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-px bg-orange-600" />
                                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.5em] uppercase">SYSTEM_DEMONSTRATION</span>
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8">
                                PREDICTIVE<br />
                                <span className="text-orange-600">ANALYTICS_CORE</span>
                            </h2>
                            <p className="text-white/40 text-sm md:text-base font-medium leading-relaxed max-w-lg mb-10">
                                Beyond simple visualization. Nexoer AI applies neural-weight analysis to transform 
                                <span className="text-white"> complex heterogeneous telemetry </span> 
                                into strategic market dominance.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {features.map((f, i) => (
                                <motion.div
                                    key={f.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl group hover:border-orange-600/30 transition-all"
                                >
                                    <div className="w-10 h-10 bg-orange-600 flex items-center justify-center rounded-lg text-black mb-4 shadow-lg shadow-orange-600/20 group-hover:scale-110 transition-transform">
                                        {f.icon}
                                    </div>
                                    <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-2">{f.title}</h4>
                                    <p className="text-[10px] text-white/30 uppercase font-bold leading-tight tracking-wide">{f.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-6">
                            <a href="#services" className="flex items-center gap-4 bg-white hover:bg-orange-600 text-black hover:text-white px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all group w-fit">
                                EXPLORE_FULL_ARCHITECTURE
                                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>

                    {/* Right: Functional Neural Dashboard Mockup */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-12 xl:col-span-7"
                    >
                        <div className="relative group/dash">
                            {/* Decorative Edge Glow */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-orange-600/20 to-transparent rounded-3xl blur opacity-30 group-hover/dash:opacity-50 transition-opacity" />
                            
                            <div className="relative bg-[#0a0a09] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                                {/* Dashboard Top Bar */}
                                <div className="bg-white/[0.03] px-6 py-4 border-b border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="flex gap-1.5">
                                            <div className="w-2 h-2 rounded-full bg-red-900/40" />
                                            <div className="w-2 h-2 rounded-full bg-orange-900/40" />
                                            <div className="w-2 h-2 rounded-full bg-green-900/40" />
                                        </div>
                                        <span className="font-mono text-[9px] text-white/30 tracking-widest font-black uppercase">NEXOER_DASHBOARD_v.8.0.2</span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                            <span className="font-mono text-[8px] text-green-500/80 font-black">ACTIVE_CORE</span>
                                        </div>
                                        <span className="font-mono text-[8px] text-white/20 font-black">UTC_12:59:18</span>
                                    </div>
                                </div>

                                <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                                    {/* Left Status Rail */}
                                    <div className="md:col-span-4 space-y-6">
                                        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
                                            <h5 className="text-[8px] text-white/20 font-black tracking-widest uppercase mb-4">CORE_METRIC_ALPHA</h5>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-black text-white tracking-tighter">98.4<span className="text-orange-600">%</span></span>
                                            </div>
                                            <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: "98.4%" }}
                                                    transition={{ duration: 2, ease: "easeOut" }}
                                                    className="h-full bg-orange-600"
                                                />
                                            </div>
                                        </div>

                                        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
                                            <h5 className="text-[8px] text-white/20 font-black tracking-widest uppercase mb-4">DEPLOYED_NODES</h5>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-3xl font-black text-white tracking-tighter">230<span className="text-orange-600">+</span></span>
                                            </div>
                                            <p className="text-[8px] text-orange-600/60 font-black mt-2">GLOBAL_CLUSTER_ACTIVE</p>
                                        </div>

                                        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5">
                                            <h5 className="text-[8px] text-white/20 font-black tracking-widest uppercase mb-4">OPERATIONAL_STATUS</h5>
                                            <div className="space-y-3">
                                                {["SYNC_0", "SYNC_1", "SYNC_2"].map((s, idx) => (
                                                    <div key={s} className="flex items-center justify-between">
                                                        <span className="text-[9px] text-white/40 font-black">{s}</span>
                                                        <span className="text-[9px] text-orange-600 font-black">ESTABLISHED</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Data Stream */}
                                    <div className="md:col-span-8 flex flex-col gap-6">
                                        {/* Activity Chart Mockup */}
                                        <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-xl p-6 relative group/chart overflow-hidden">
                                            <div className="flex items-center justify-between mb-8">
                                                <h5 className="text-[8px] text-white/20 font-black tracking-widest uppercase">STRATEGIC_TREND_FEED</h5>
                                                <div className="flex gap-2">
                                                    <div className="px-2 py-1 rounded bg-orange-600/10 border border-orange-600/20 text-[7px] text-orange-600 font-black">REALTIME</div>
                                                </div>
                                            </div>
                                            
                                            <div className="h-40 flex items-end justify-between gap-1">
                                                {[40, 70, 45, 90, 65, 85, 50, 95, 60, 80, 55, 100].map((h, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ height: 0 }}
                                                        whileInView={{ height: `${h}%` }}
                                                        transition={{ duration: 1, delay: i * 0.05 }}
                                                        className="flex-1 bg-gradient-to-t from-orange-600/40 to-orange-600 rounded-t-sm"
                                                    />
                                                ))}
                                            </div>

                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/chart:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                                                <span className="px-4 py-2 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-lg">CALIBRATING_DATA_STREAM...</span>
                                            </div>
                                        </div>

                                        {/* Neural Log Terminal */}
                                        <div className="h-32 bg-black/40 rounded-xl p-4 font-mono text-[9px] overflow-hidden border border-white/5">
                                            <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
                                                <Zap className="w-3 h-3 text-orange-600" />
                                                <span className="text-white/20 uppercase tracking-[0.2em] font-black">PROCESS_LOG_STREAM</span>
                                            </div>
                                            <div className="space-y-1">
                                                <AnimatePresence mode="popLayout">
                                                    {processLog.map((log, i) => (
                                                        <motion.div
                                                            key={log + i}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            exit={{ opacity: 0, scale: 0.95 }}
                                                            className="flex items-center gap-3"
                                                        >
                                                            <span className="text-orange-600/40">{">"}</span>
                                                            <span className={i === 0 ? "text-orange-600" : "text-white/30"}>{log}</span>
                                                        </motion.div>
                                                    ))}
                                                </AnimatePresence>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Security Footer */}
                                <div className="bg-white/[0.03] px-6 py-3 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-8">
                                        <div className="flex items-center gap-2">
                                            <ShieldCheck className="w-3 h-3 text-orange-600" />
                                            <span className="text-[8px] text-white/40 font-black uppercase">PROTECTION_VERIFIED_v2</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Globe className="w-3 h-3 text-white/20" />
                                            <span className="text-[8px] text-white/40 font-black uppercase">GLOBAL_CLUSTER_LB:ACTIVE</span>
                                        </div>
                                    </div>
                                    <span className="text-[8px] text-white/10 font-black">NEXOER_GEN_VIII // SHIELD_ACTIVE</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default DemoShowcaseSection;
