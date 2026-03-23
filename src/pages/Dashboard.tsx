import React, { useState, useEffect } from "react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import {
    LayoutDashboard,
    Database,
    Cpu,
    Activity,
    Settings,
    HelpCircle,
    LineChart,
    Server,
    ShieldCheck,
    Zap,
    ChevronRight,
    Plus,
    ArrowUpRight,
    Search,
    Bell,
    User
} from "lucide-react";
import {
    LineChart as ReLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as ReTooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import { motion } from "framer-motion";

const performanceData = [
    { name: "00:00", load: 30, gpu: 45, latency: 12 },
    { name: "04:00", load: 45, gpu: 55, latency: 15 },
    { name: "08:00", load: 75, gpu: 85, latency: 22 },
    { name: "12:00", load: 85, gpu: 95, latency: 28 },
    { name: "16:00", load: 60, gpu: 70, latency: 18 },
    { name: "20:00", load: 40, gpu: 50, latency: 14 },
    { name: "23:59", load: 35, gpu: 48, latency: 13 },
];

const Dashboard = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full bg-[#0a0a0a] text-[#ededed] font-mono selection:bg-primary/30">
                <Sidebar className="border-r border-white/5 bg-[#0d0d0d]">
                    <SidebarHeader className="p-6 border-b border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                                <Cpu className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <span className="font-display font-bold text-xl tracking-tight">Nexoer<span className="text-primary">AI</span></span>
                        </div>
                    </SidebarHeader>
                    <SidebarContent className="p-4">
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton isActive className="hover:bg-white/5 active:bg-primary/10 transition-colors">
                                    <LayoutDashboard className="w-4 h-4 mr-2" />
                                    <span>Dashboard</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton className="hover:bg-white/5 transition-colors">
                                    <Database className="w-4 h-4 mr-2" />
                                    <span>Data Sources</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton className="hover:bg-white/5 transition-colors">
                                    <LineChart className="w-4 h-4 mr-2" />
                                    <span>Analytics</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton className="hover:bg-white/5 transition-colors">
                                    <Zap className="w-4 h-4 mr-2" />
                                    <span>AI Workflows</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <div className="my-4 px-2">
                                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Systems</p>
                            </div>
                            <SidebarMenuItem>
                                <SidebarMenuButton className="hover:bg-white/5 transition-colors">
                                    <Server className="w-4 h-4 mr-2" />
                                    <span>Infrastructure</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton className="hover:bg-white/5 transition-colors">
                                    <ShieldCheck className="w-4 h-4 mr-2" />
                                    <span>Security</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton className="hover:bg-white/5 transition-colors">
                                    <Settings className="w-4 h-4 mr-2" />
                                    <span>Settings</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarContent>
                </Sidebar>

                <SidebarInset className="flex-1 overflow-auto bg-[#0a0a0a] p-0">
                    <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl z-50">
                        <div className="flex items-center gap-4">
                            <SidebarTrigger />
                            <div className="h-4 w-px bg-white/10" />
                            <h1 className="text-sm font-medium uppercase tracking-widest text-white/50">Command Center <span className="text-white/20 mx-2">/</span> Overview</h1>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="relative hidden md:block">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                <input
                                    type="text"
                                    placeholder="COMMAND [K]..."
                                    className="bg-white/5 border border-white/10 rounded-md pl-10 pr-4 py-1.5 text-xs focus:outline-none focus:border-primary/50 text-white w-64 transition-all"
                                />
                            </div>
                            <div className="flex items-center gap-4">
                                <button className="relative w-8 h-8 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors">
                                    <Bell className="w-4 h-4 text-white/50" />
                                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
                                </button>
                                <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-primary-foreground/50 border border-white/10 p-px">
                                    <div className="w-full h-full bg-[#0d0d0d] rounded flex items-center justify-center overflow-hidden">
                                        <User className="w-4 h-4 text-white/50" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header>

                    <main className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 md:space-y-8">
                        {/* Top Stats Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { label: "Active Nodes", value: "1,284", icon: LayoutDashboard, trend: "+12.5%", color: "text-blue-400" },
                                { label: "AI Throughput", value: "48.2 GB/s", icon: Zap, trend: "+4.2%", color: "text-primary" },
                                { label: "System Uptime", value: "99.998%", icon: Server, trend: "-", color: "text-emerald-400" },
                                { label: "Mean Latency", value: "14.2ms", icon: Activity, trend: "-2.1%", color: "text-orange-400" },
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all group"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-2 rounded bg-white/5 border border-white/10 ${stat.color} group-hover:bg-primary/10 transition-colors`}>
                                            <stat.icon className="w-4 h-4" />
                                        </div>
                                        <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">{stat.label}</span>
                                    </div>
                                    <div className="flex items-end justify-between">
                                        <h3 className="text-2xl font-bold font-display">{stat.value}</h3>
                                        <span className={`text-[10px] font-bold ${stat.trend.startsWith("+") ? "text-emerald-400" : "text-orange-400"}`}>
                                            {stat.trend}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Middle Section: AI Process and Input */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Widget B: AI Process Visualizer (Powered by NVIDIA) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="lg:col-span-8 bg-[#0d0d0d] border border-white/10 rounded-2xl overflow-hidden flex flex-col min-h-[350px] md:min-h-[500px]"
                            >
                                <div className="p-4 md:p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/[0.02]">
                                    <div className="flex items-center gap-4">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                        <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-white/50">Widget B: AI Intelligence Visualizer</h2>
                                    </div>
                                    <div className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 flex items-center gap-2">
                                        <Cpu className="w-3 h-3 text-primary" />
                                        <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Powered by NVIDIA RTX AI SDK</span>
                                    </div>
                                </div>
                                <div className="flex-1 p-8 relative flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(115,115,115,0.05)_0,transparent_100%)]">
                                    {/* Mock Visualizer Flow */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-full h-full max-w-4xl max-h-[400px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={performanceData}>
                                                    <defs>
                                                        <linearGradient id="colorGpu" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                                                    <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                                                    <ReTooltip
                                                        contentStyle={{
                                                            backgroundColor: "#1a1a1a",
                                                            border: "1px solid rgba(255,255,255,0.1)",
                                                            borderRadius: "8px",
                                                            fontSize: "12px",
                                                            color: "#fff"
                                                        }}
                                                    />
                                                    <Area type="monotone" dataKey="gpu" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorGpu)" strokeWidth={2} />
                                                    <Line type="monotone" dataKey="load" stroke="#60a5fa" strokeWidth={2} dot={{ r: 4, fill: "#60a5fa", strokeWidth: 0 }} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Scanning Animation Overlays */}
                                    <div className="absolute top-1/4 left-1/4 w-32 h-32 border-l border-t border-primary/40 rounded-tl-xl" />
                                    <div className="absolute bottom-1/4 right-1/4 w-32 h-32 border-r border-b border-primary/40 rounded-br-xl" />
                                </div>
                                <div className="p-4 md:p-6 border-t border-white/5 bg-white/[0.01] grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Inference Rate</p>
                                        <p className="text-lg font-bold">1,240 pk/s</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Model Confidence</p>
                                        <p className="text-lg font-bold">98.4%</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Pattern Matches</p>
                                        <p className="text-lg font-bold">8,421</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Widget A: Input Section */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="lg:col-span-4 space-y-6"
                            >
                                <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-4 md:p-6 h-full flex flex-col">
                                    <div className="flex items-center justify-between mb-8">
                                        <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-white/50">Widget A: Data Sources</h2>
                                        <button className="w-8 h-8 rounded bg-primary/10 border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="space-y-4 flex-1">
                                        {[
                                            { name: "Oracle SQL Engine", id: "SRV-102", status: "stable", delay: "2ms" },
                                            { name: "Azure Blob Stor", id: "AZ-P04", status: "active", delay: "45ms" },
                                            { name: "PostgreSQL Production", id: "DB-X02", status: "warning", delay: "128ms" },
                                            { name: "NVIDIA DGX Cluster", id: "GPU-CLUSTER", status: "stable", delay: "0.5ms" },
                                        ].map((source, i) => (
                                            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between group hover:bg-white/[0.07] transition-all cursor-pointer">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2 h-2 rounded-full ${source.status === 'stable' ? 'bg-emerald-400' : source.status === 'active' ? 'bg-blue-400' : 'bg-orange-400'}`} />
                                                    <div>
                                                        <p className="text-xs font-bold text-white/80">{source.name}</p>
                                                        <p className="text-[9px] text-white/30 font-bold">{source.id}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] font-bold text-white/50">{source.delay}</p>
                                                    <ChevronRight className="w-3 h-3 ml-auto text-white/20 group-hover:text-primary transition-colors" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full mt-6 py-4 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white/50 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2">
                                        <LayoutDashboard className="w-3 h-3" />
                                        CONFIGURE GLOBAL DATA MESH
                                    </button>
                                </div>
                            </motion.div>
                        </div>

                        {/* Bottom Section: Infrastructure Health */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                            {/* Widget C: Infrastructure Health */}
                            <div className="lg:col-span-3 bg-[#0d0d0d] border border-white/10 rounded-2xl p-4 md:p-6">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
                                    <div className="flex items-center gap-4">
                                        <Activity className="w-5 h-5 text-primary" />
                                        <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-white/50">Widget C: Infrastructure Health Matrix</h2>
                                    </div>
                                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/30">
                                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" /> GPU LOAD</span>
                                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400" /> SYSTEM LOAD</span>
                                    </div>
                                </div>
                                <div className="h-[200px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <ReLineChart data={performanceData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                            <XAxis dataKey="name" stroke="none" />
                                            <ReTooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }} />
                                            <Line type="stepAfter" dataKey="gpu" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                                            <Line type="stepAfter" dataKey="load" stroke="#60a5fa" strokeWidth={2} dot={false} />
                                        </ReLineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* System Logs / Alerts */}
                            <div className="lg:col-span-1 bg-[#0d0d0d] border border-white/10 rounded-2xl p-4 md:p-6">
                                <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-white/50 mb-4 md:mb-6 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                    System Logs
                                </h2>
                                <div className="space-y-4 overflow-hidden">
                                    {[
                                        { time: "14:24:02", msg: "AI Inference successful", type: "success" },
                                        { time: "14:23:45", msg: "NVIDIA CUDA Warp initialized", type: "info" },
                                        { time: "14:22:12", msg: "Load balancing triggered", type: "warning" },
                                        { time: "14:21:55", msg: "Data ingestion rate spikes", type: "msg" },
                                    ].map((log, i) => (
                                        <div key={i} className="flex gap-4 group">
                                            <span className="text-[9px] font-bold text-white/20 pt-0.5">{log.time}</span>
                                            <p className={`text-[10px] font-medium ${log.type === 'success' ? 'text-emerald-400' : log.type === 'warning' ? 'text-orange-400' : 'text-white/60'}`}>
                                                {log.msg}
                                            </p>
                                        </div>
                                    ))}
                                    <div className="pt-4 mt-4 border-t border-white/5">
                                        <button className="text-[10px] font-bold text-primary flex items-center gap-1 hover:underline">
                                            VIEW FULL SYSTEM JOURNALS <ArrowUpRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
};

export default Dashboard;
