import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { Activity, Database, Zap, Binary, ChevronRight, BarChart3, ShieldCheck, Globe, Target, Cpu, Terminal, RefreshCcw, Lock, Server } from "lucide-react";

type ModuleType = "PERFORMANCE" | "SECURITY" | "NETWORK";

const NeuralIntelligenceHub = () => {
    const [processLog, setProcessLog] = useState<string[]>([]);
    const [currentTime, setCurrentTime] = useState("");
    const [activeModule, setActiveModule] = useState<ModuleType>("PERFORMANCE");
    const [isScanning, setIsScanning] = useState(false);
    const [metrics, setMetrics] = useState({ cpu: 42, mem: 68, lat: 12 });

    const logs = [
        "NEURAL_WEIGHTS_CALIBRATED_98.4%",
        "PREDICTIVE_SYNC_ESTABLISHED...",
        "INITIALIZING_NEURAL_PIPELINE...",
        "GENERATING_ALPHA_STRATEGY_NODE...",
        "DATA_NORMALIZATION_SUCCESS_0xFA",
        "CONNECTING_HETEROGENEOUS_SOURCES...",
        "OPTIMIZING_ENTERPRISE_TELEMETRY...",
        "PROTECTION_VERIFIED_v2"
    ];

    // Simulate real-time metric fluctuations
    useEffect(() => {
        const interval = setInterval(() => {
            setMetrics({
                cpu: Math.floor(Math.random() * (45 - 38 + 1)) + 38,
                mem: Math.floor(Math.random() * (72 - 65 + 1)) + 65,
                lat: Math.floor(Math.random() * (15 - 8 + 1)) + 8
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const triggerDeepScan = useCallback(() => {
        setIsScanning(true);
        setProcessLog(prev => ["INITIATING_DEEP_SYSTEM_SCAN...", ...prev]);
        setTimeout(() => {
            setIsScanning(false);
            setProcessLog(prev => ["SCAN_COMPLETE: ALL_SYSTEMS_OPTIMAL", ...prev]);
        }, 2000);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setProcessLog(prev => {
                const next = logs[Math.floor(Math.random() * logs.length)];
                return [next, ...prev.slice(0, 4)];
            });
        }, 2500);
        
        const timeInterval = setInterval(() => {
            const now = new Date();
            setCurrentTime(now.getUTCHours().toString().padStart(2, '0') + ":" + 
                           now.getUTCMinutes().toString().padStart(2, '0') + ":" + 
                           now.getUTCSeconds().toString().padStart(2, '0'));
        }, 1000);

        return () => {
            clearInterval(interval);
            clearInterval(timeInterval);
        };
    }, []);

    const pillars = [
        { id: "arch", label: "Neural Architecture", status: "Verified", desc: "High-density real-time telemetry processing.", icon: <Cpu /> },
        { id: "edge", label: "Edge Deployment", status: "Optimized", desc: "Low-latency global infrastructure relays.", icon: <Globe /> },
        { id: "sec", label: "Security Protocol", status: "Shield_V2", desc: "Automated GEN-VIII intrusion detection.", icon: <ShieldCheck /> }
    ];

    const pipeline = [
        { title: "DATA_AGGREGATION", icon: <Database />, desc: "Multiple integrated business systems." },
        { title: "NEURAL_PROCESSING", icon: <Binary />, desc: "GEN-VIII AI algorithms analysis." },
        { title: "TREND_IDENTIFICATION", icon: <Activity />, desc: "Micro/Macro pattern extraction." },
        { title: "AUTOMATED_REPORTING", icon: <BarChart3 />, desc: "Real-time strategic dashboards." }
    ];

    return (
        <section id="intelligence" className="py-24 relative overflow-hidden bg-[#050505] border-t border-white/5">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            
            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Target className="w-5 h-5 text-orange-600" />
                            <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.5em] uppercase">NEURAL_INTELLIGENCE_HUB_v.8.0.2</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none mb-6">
                            PREDICTIVE<br />
                            <span className="text-orange-600">CORE_VISION</span>
                        </h2>
                        <p className="text-white/40 text-[11px] font-black uppercase leading-relaxed tracking-widest border-l border-orange-600/30 pl-6">
                            We deploy neural architectures that transform heterogeneous enterprise telemetry into strategic market dominance.
                            <span className="block mt-2 text-white/20">BEYOND SIMPLE VISUALIZATION. DRIVING INTELLIGENT INSIGHTS.</span>
                        </p>
                    </motion.div>

                    <div className="flex gap-4">
                        <motion.div 
                            whileHover={{ scale: 1.05 }}
                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg cursor-help transition-all"
                        >
                            <span className="block text-[8px] text-white/30 font-black uppercase tracking-widest mb-1">Precision_Score</span>
                            <span className="text-xl font-black text-orange-600">98.4%</span>
                        </motion.div>
                        <motion.div 
                            whileHover={{ scale: 1.05 }}
                            className="px-4 py-2 bg-orange-600/10 border border-orange-600/20 rounded-lg cursor-help transition-all"
                        >
                            <span className="block text-[8px] text-white/30 font-black uppercase tracking-widest mb-1">UNIT_CLASS</span>
                            <span className="text-xl font-black text-white">GEN_VIII</span>
                        </motion.div>
                    </div>
                </div>

                {/* Main All-In-One Dashboard */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-[#0a0a09] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden group/dash"
                >
                    {/* Interior Glow */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] pointer-events-none" />

                    {/* Dashboard Header: Interactive Tabs */}
                    <div className="px-4 md:px-8 py-0 border-b border-white/5 flex items-center justify-between gap-4 bg-white/[0.02]">
                        <div className="flex items-center overflow-x-auto no-scrollbar -mb-px">
                            {[
                                { id: "PERFORMANCE", icon: <BarChart3 className="w-3.5 h-3.5" /> },
                                { id: "SECURITY", icon: <Lock className="w-3.5 h-3.5" /> },
                                { id: "NETWORK", icon: <Server className="w-3.5 h-3.5" /> }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveModule(tab.id as ModuleType)}
                                    className={`px-4 md:px-6 py-4 md:py-6 font-mono text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2 border-b-2 transition-all shrink-0 ${
                                        activeModule === tab.id 
                                        ? "text-orange-600 border-orange-600 bg-orange-600/5" 
                                        : "text-white/20 border-transparent hover:text-white/40"
                                    }`}
                                >
                                    {tab.icon}
                                    {tab.id}
                                </button>
                            ))}
                        </div>
                        <div className="hidden lg:flex items-center gap-8 py-4">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                <span className="font-mono text-[9px] text-green-500 font-black">ACTIVE_CORE</span>
                            </div>
                            <span className="font-mono text-[9px] text-white/30 font-black uppercase">UTC_{currentTime || "12:59:18"}</span>
                        </div>
                    </div>

                    <div className="p-6 md:p-8 lg:p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            
                            {/* Left Col: Strategic Pillars & Stats */}
                            <div className="lg:col-span-4 space-y-8">
                                <div className="space-y-4">
                                    {pillars.map((p, i) => (
                                        <motion.div 
                                            key={p.label}
                                            whileHover={{ x: 5 }}
                                            className="group/pillar p-4 rounded-xl hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all cursor-pointer"
                                        >
                                            <div className="flex items-center gap-4 mb-2">
                                                <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-orange-600 transition-colors group-hover/pillar:bg-orange-600 group-hover/pillar:text-black">
                                                    {p.icon}
                                                </div>
                                                <div className="flex-1 flex items-center justify-between">
                                                    <h4 className="text-[11px] font-black text-white uppercase">{p.label}</h4>
                                                    <span className="text-[8px] font-mono text-orange-600/60 uppercase">{p.status}</span>
                                                </div>
                                            </div>
                                            <p className="text-[9px] text-white/20 uppercase font-bold pl-12 leading-tight">{p.desc}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="pt-8 border-t border-white/5 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <span className="block text-4xl font-black text-white tracking-tighter">230+</span>
                                            <span className="block text-[8px] text-white/20 font-black uppercase tracking-[0.2em]">DEPLOYED_NODES</span>
                                        </div>
                                        <motion.button 
                                            whileTap={{ scale: 0.95 }}
                                            onClick={triggerDeepScan}
                                            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-orange-600 hover:border-orange-600 transition-all bg-white/[0.02]"
                                        >
                                            <RefreshCcw className={`w-4 h-4 ${isScanning ? "animate-spin text-orange-600" : ""}`} />
                                        </motion.button>
                                    </div>

                                    {/* Real-time Hardware Telemetry */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {[
                                            { label: "CPU", val: metrics.cpu, color: "orange" },
                                            { label: "MEM", val: metrics.mem, color: "white" },
                                            { label: "LAT", val: metrics.lat, color: "orange" }
                                        ].map((m) => (
                                            <div key={m.label} className="bg-white/[0.01] border border-white/5 rounded-lg p-3">
                                                <span className="block text-[7-px] text-white/20 font-black mb-2 uppercase">{m.label}</span>
                                                <div className="text-[10px] font-mono text-white/80 font-black mb-2">{m.val}{m.label === 'LAT' ? 'ms' : '%'}</div>
                                                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div 
                                                        animate={{ width: `${m.val}%` }}
                                                        className={`h-full ${m.color === 'orange' ? 'bg-orange-600' : 'bg-white/40'}`}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Center Col: Multi-Module Visualizer */}
                            <div className="lg:col-span-5 flex flex-col gap-8">
                                <AnimatePresence mode="wait">
                                    {activeModule === "PERFORMANCE" && (
                                        <motion.div 
                                            key="perf"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="bg-black/40 border border-white/5 rounded-2xl p-6 relative flex flex-col group/feed h-full min-h-[300px]"
                                        >
                                            <div className="flex items-center justify-between mb-8">
                                                <div className="flex items-center gap-3">
                                                    <Activity className="w-4 h-4 text-orange-600" />
                                                    <h5 className="text-[9px] text-white/40 font-black uppercase tracking-widest">STRATEGIC_TREND_FEED</h5>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[7px] text-white/20 font-mono">NODE_7.A</span>
                                                    <div className="px-2 py-0.5 rounded-sm bg-orange-600/10 border border-orange-600/20 text-[7px] text-orange-600 font-black uppercase">LIVE_SYNC</div>
                                                </div>
                                            </div>

                                            <div className="flex-1 flex items-end gap-1.5 pt-8">
                                                {[60, 45, 80, 55, 95, 70, 40, 85, 30, 100, 65, 50, 90, 45, 75].map((h, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ height: 0 }}
                                                        animate={{ height: isScanning ? [0, 100, 0] : `${h}%` }}
                                                        transition={{ 
                                                            duration: isScanning ? 0.5 : 1.5, 
                                                            delay: isScanning ? i * 0.02 : i * 0.03, 
                                                            ease: "easeOut",
                                                            repeat: isScanning ? Infinity : 0
                                                        }}
                                                        className="flex-1 bg-gradient-to-t from-orange-600/10 to-orange-600 rounded-t-[2px] cursor-pointer hover:brightness-125 transition-all"
                                                    />
                                                ))}
                                            </div>
                                            
                                            <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover/feed:opacity-100 transition-opacity bg-gradient-to-t from-black to-transparent pointer-events-none">
                                                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">TOUCH_BAR_INTERACTIVE_ENABLE</span>
                                            </div>
                                        </motion.div>
                                    )}

                                    {(activeModule === "SECURITY" || activeModule === "NETWORK") && (
                                        <motion.div 
                                            key="other"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="bg-orange-600/5 border border-orange-600/10 rounded-2xl p-8 flex flex-col items-center justify-center h-full min-h-[300px] text-center"
                                        >
                                            <Zap className="w-12 h-12 text-orange-600 mb-6 animate-pulse" />
                                            <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-4">INITIALIZING_{activeModule}_BRIDGE</h4>
                                            <p className="text-[10px] text-white/40 uppercase font-black tracking-widest max-w-[200px]">Negotiating secure neural handshake with global clusters...</p>
                                            <motion.div 
                                                animate={{ width: ["0%", "100%", "0%"] }}
                                                transition={{ duration: 3, repeat: Infinity }}
                                                className="h-1 bg-orange-600 mt-8 w-32 rounded-full"
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="grid grid-cols-2 gap-4">
                                    {pipeline.map((item, idx) => (
                                        <motion.button 
                                            key={item.title} 
                                            whileHover={{ y: -3 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex gap-3 text-left hover:border-orange-600/20 transition-all"
                                        >
                                            <div className="text-orange-600 pt-0.5">
                                                {idx === 0 && <Database className="w-3.5 h-3.5" />}
                                                {idx === 1 && <Binary className="w-3.5 h-3.5" />}
                                                {idx === 2 && <Activity className="w-3.5 h-3.5" />}
                                                {idx === 3 && <BarChart3 className="w-3.5 h-3.5" />}
                                            </div>
                                            <div>
                                                <h6 className="text-[8px] font-black text-white uppercase tracking-wider mb-1">{item.title}</h6>
                                                <p className="text-[7px] text-white/30 uppercase font-bold leading-tight">{item.desc}</p>
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Right Col: Terminal & Comms */}
                            <div className="lg:col-span-3 flex flex-col gap-6">
                                {/* Process Stream Terminal */}
                                <div className="flex-1 bg-black rounded-2xl p-6 border border-white/10 font-mono overflow-hidden relative shadow-inner">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2 text-orange-600/40">
                                            <Terminal className="w-3 h-3" />
                                            <span className="text-[9px] font-black uppercase tracking-widest">LIVE_LOGS</span>
                                        </div>
                                        <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                                    </div>
                                    <div className="space-y-3">
                                        <AnimatePresence mode="popLayout">
                                            {processLog.map((log, i) => (
                                                <motion.div
                                                    key={log + i}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                    className="flex gap-3 leading-tight"
                                                >
                                                    <span className="text-[9px] text-orange-600/40 uppercase font-black tracking-tighter shrink-0">{">"}</span>
                                                    <span className={`text-[9px] font-black tracking-tight ${i === 0 ? "text-orange-600" : "text-white/20"}`}>
                                                        {log}
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </div>
                                    {/* Scan Overlay Effect */}
                                    {isScanning && (
                                        <motion.div 
                                            initial={{ top: "-100%" }}
                                            animate={{ top: "100%" }}
                                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                            className="absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-orange-600/20 to-transparent z-10 pointer-events-none"
                                        />
                                    )}
                                </div>

                                {/* Operational Sync Status */}
                                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 space-y-4 relative overflow-hidden group/sync-card">
                                    <div className="absolute inset-0 bg-orange-600/[0.01] opacity-0 group-hover/sync-card:opacity-100 transition-opacity" />
                                    <h5 className="text-[8px] text-white/20 font-black tracking-widest uppercase mb-4 relative z-10">OPERATIONAL_STATUS</h5>
                                    <div className="space-y-4 relative z-10">
                                        {["SYNC_0", "SYNC_1", "SYNC_2"].map((s) => (
                                            <div key={s} className="flex items-center justify-between group/sync cursor-pointer">
                                                <span className="text-[9px] text-white/40 font-black transition-all group-hover/sync:text-orange-600 group-hover/sync:translate-x-1">{s}</span>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1 h-1 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                                                    <span className="text-[9px] text-orange-600 font-black uppercase">ESTABLISHED</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <motion.a 
                                    href="#solutions"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={triggerDeepScan}
                                    className="w-full bg-orange-600 hover:bg-white text-white hover:text-orange-600 p-4 rounded-xl font-black uppercase text-[10px] tracking-[0.3em] transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(234,88,12,0.3)] active:shadow-none block"
                                >
                                    {isScanning ? "SCANNING..." : "EXPLORE_ARCH"}
                                    <ChevronRight className={`w-4 h-4 ${isScanning ? "animate-pulse" : ""}`} />
                                </motion.a>
                            </div>
                        </div>
                    </div>

                    {/* Dashboard Tactical Footer */}
                    <div className="px-6 md:px-8 py-4 bg-white/[0.03] border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
                        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 md:gap-12">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                                <span className="text-[8px] text-white/30 font-black uppercase tracking-widest">SHIELD_V2_ACTIVE</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe className="w-3.5 h-3.5 text-white/20" />
                                <span className="text-[8px] text-white/30 font-black uppercase tracking-widest">LB_SYNC: GLOBAL</span>
                            </div>
                            <div className="hidden sm:flex items-center gap-2">
                                <RefreshCcw className={`w-3.5 h-3.5 text-white/20 ${isScanning ? "animate-spin" : ""}`} />
                                <span className="text-[8px] text-white/30 font-black uppercase tracking-widest">HEARTBEAT: 0.8s</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex flex-col items-end">
                                <span className="text-[8px] text-orange-600/60 font-black uppercase leading-none mb-1">SYSTEM_NODE</span>
                                <span className="text-[9px] text-white/40 font-black uppercase leading-none">GEN_VIII_ACTIVE</span>
                            </div>
                            <div className="w-3 h-3 rounded-md bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)] animate-pulse" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NeuralIntelligenceHub;
