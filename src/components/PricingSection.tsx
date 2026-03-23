import { motion, AnimatePresence } from "framer-motion";
import { Check, Box, BarChart3, Diamond, ShieldCheck, X, Zap, Cpu, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const plans = [
    {
        name: "Baseline",
        sub: "Individual Node",
        price: { monthly: 499, annual: 399 },
        stripeLinks: {
            monthly: "https://buy.stripe.com/test_3cI8wR4Treaz7JU1my3sI00?success_url=" + encodeURIComponent(window.location.origin + "/payment-success"),
            annual: "https://buy.stripe.com/test_cNicN7dpXd6vggq0iu3sI02?success_url=" + encodeURIComponent(window.location.origin + "/payment-success")
        },
        description: "Entry-level neural compute for small projects and individual developers.",
        icon: <Box className="w-8 h-8" />,
        color: "orange",
        features: [
            "Up to 5 Data Sources",
            "Standard GPU Acceleration",
            "Real-time Dashboards",
            "API Access (Basic)",
            "Unlimited Bandwidth",
            "Community Support"
        ],
        detailedFeatures: [
            { category: "Compute", items: ["Standard GPU (T4/L4)", "10GB Shared Memory", "5 Concurrent Jobs", "Basic Thermal MGMT"] },
            { category: "Networking", items: ["Unlimited Data Transfer", "Standard CDN Integration", "Basic Firewall", "Port 80/443 Access"] },
            { category: "Security", items: ["SOC 2 Type I", "Basic Auth", "HTTPS Encryption", "Monthly Backups"] },
            { category: "Support", items: ["Community Forum", "Email (48h Response)", "Documentation Access", "Knowledge Base"] }
        ],
        highlight: false
    },
    {
        name: "Advanced",
        sub: "Pro Cluster",
        price: { monthly: 1499, annual: 1199 },
        stripeLinks: {
            monthly: "https://buy.stripe.com/test_cNi4gB0Db1nNggq8P03sI01?success_url=" + encodeURIComponent(window.location.origin + "/payment-success"),
            annual: "https://buy.stripe.com/test_cNi4gB0Db1nNggq8P03sI01?success_url=" + encodeURIComponent(window.location.origin + "/payment-success")
        },
        description: "Our most popular tier for growing engineering teams and AI startups.",
        icon: <Zap className="w-8 h-8" />,
        color: "orange",
        features: [
            "Unlimited Data Sources",
            "RTX 6000 Ada Acceleration",
            "Predictive Trend Analysis",
            "Full API Access",
            "24/7 Priority Support",
            "Neural Core Access"
        ],
        detailedFeatures: [
            { category: "Compute", items: ["NVIDIA RTX 6000 Ada", "48GB VRAM per Node", "20 Concurrent Jobs", "Active Liquid Cooling"] },
            { category: "Networking", items: ["Dedicated IP Address", "Global Acceleration", "Advanced DDoS Protection", "Custom Routing"] },
            { category: "Security", items: ["SOC 2 Type II", "RBAC Controls", "Encrypted Data at Rest", "Daily Backups"] },
            { category: "Support", items: ["24/7 Slack Connect", "Priority Phone Support", "Solutions Architect Access", "Custom Onboarding"] }
        ],
        highlight: true
    },
    {
        name: "Enterprise",
        sub: "Sector Alpha",
        price: { monthly: 2499, annual: 1999 },
        stripeLinks: { monthly: "", annual: "" },
        description: "Military-grade infrastructure for large-scale enterprise deployments.",
        icon: <Diamond className="w-8 h-8" />,
        color: "orange",
        features: [
            "On-premise Deployment",
            "Custom NVIDIA SDK",
            "Zero-latency Processing",
            "Military-grade Security",
            "White-glove Service",
            "Alpha Node Status"
        ],
        detailedFeatures: [
            { category: "Compute", items: ["NVIDIA H100 Cluster", "Scalable VRAM Clusters", "Unlimited Job Queue", "Air-Gapped Ops"] },
            { category: "Networking", items: ["Quantum Encryption", "P2P Private Network", "Custom Security Policy", "Dedicated Fiber Loop"] },
            { category: "Security", items: ["HIPAA/GDPR Ready", "HSM Integration", "Audit-Ready Logging", "Real-time Backups"] },
            { category: "Support", items: ["Dedicated Support Team", "On-site Implementation", "Bi-weekly Strategy Sync", "24/7 On-call Eng"] }
        ],
        highlight: false
    }
];

const PricingModal = ({ plan, isOpen, onClose, billing }: { plan: any, isOpen: boolean, onClose: () => void, billing: string }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                    />
                    
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-4xl bg-[#0d0d0c] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(234,88,12,0.1)]"
                    >
                        {/* Modal Header */}
                        <div className={`p-8 md:p-12 flex justify-between items-start ${plan.highlight ? 'bg-orange-600' : 'bg-white/5 border-b border-white/5'}`}>
                            <div>
                                <h3 className={`text-3xl md:text-5xl font-black uppercase tracking-tighter mb-2 ${plan.highlight ? 'text-white' : 'text-white'}`}>
                                    {plan.name}_<span className={plan.highlight ? 'text-black' : 'text-orange-600'}>SPECS</span>
                                </h3>
                                <p className={`font-mono text-[10px] md:text-xs font-black uppercase tracking-[0.3em] ${plan.highlight ? 'text-white/60' : 'text-white/40'}`}>
                                    {plan.sub} // TIER_{plan.name === 'Baseline' ? 'I' : plan.name === 'Advanced' ? 'II' : 'III'}
                                </p>
                            </div>
                            <button 
                                onClick={onClose}
                                className={`p-3 rounded-full border transition-all ${plan.highlight ? 'border-white/20 text-white hover:bg-white/10' : 'border-white/10 text-white/40 hover:text-white hover:border-white/20'}`}
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="p-8 md:p-12 overflow-y-auto max-h-[80vh] md:max-h-[70vh]">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {plan.detailedFeatures.map((cat: any, i: number) => (
                                    <div key={i} className="space-y-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
                                            <h4 className="font-mono text-[10px] font-black uppercase tracking-widest text-orange-600">{cat.category}</h4>
                                        </div>
                                        <ul className="space-y-4">
                                            {cat.items.map((item: string, j: number) => (
                                                <li key={j} className="flex items-start gap-4">
                                                    <Check className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                                                    <span className="text-[11px] text-white/60 font-medium uppercase tracking-tight leading-tight">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-16 p-8 bg-white/[0.02] border border-white/5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
                                <div className="flex items-baseline gap-3">
                                    <span className="text-5xl font-black text-white tracking-tighter uppercase">
                                        ${billing === "monthly" ? plan.price.monthly : plan.price.annual}
                                    </span>
                                    <span className="text-white/20 text-sm font-black uppercase tracking-widest">/Month // Annually_Sync</span>
                                </div>
                                <a href="#contact" onClick={onClose} className={`px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center gap-3 transition-all w-fit ${plan.highlight ? 'bg-orange-600 text-white hover:brightness-110 shadow-lg shadow-orange-600/20' : 'bg-white text-black hover:bg-orange-600 hover:text-white'}`}>
                                    Initialize Deployment <ShieldCheck className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Modal Decorative Footer */}
                        <div className="px-12 py-6 bg-black/40 border-t border-white/5 flex justify-between items-center overflow-hidden h-12">
                            <div className="flex gap-4">
                                {[...Array(3)].map((_, i) => <div key={i} className="w-12 h-1 bg-white/5 rounded-full" />)}
                            </div>
                            <span className="font-mono text-[8px] text-white/10 uppercase tracking-[1em] font-black">NEXOER_CORE_MODAL_ACCESS_RESERVED</span>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

const PricingSection = () => {
    const [billing, setBilling] = useState<"monthly" | "annually">("monthly");
    const [selectedPlan, setSelectedPlan] = useState<any | null>(null);

    return (
        <section id="pricing" className="py-32 bg-[#050505] relative overflow-hidden">
            {/* Background HUD elements */}
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none hidden lg:block">
                <div className="font-mono text-[10px] text-white font-black text-right space-y-2">
                    <p>CORE_ALLOCATION_V_9.2</p>
                    <p>STATUS: OPTIMIZED</p>
                    <p>SYNC_LATENCY: 0.002MS</p>
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10 max-w-7xl">
                
                {/* Header Area */}
                <div className="flex flex-col items-center text-center mb-24 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 mb-8"
                    >
                        <div className="h-px w-12 bg-orange-600/30" />
                        <span className="font-mono text-[10px] font-black uppercase tracking-[0.5em] text-orange-600">MISSION_CRITICAL_INFRASTRUCTURE</span>
                        <div className="h-px w-12 bg-orange-600/30" />
                    </motion.div>
                    
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-[8rem] font-black text-white tracking-tighter uppercase leading-[0.8] mb-8 md:mb-12"
                    >
                        Pricing <span className="text-orange-600">Tiers</span>
                    </motion.h2>

                    {/* Industrial Toggle */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-white/[0.03] p-2 rounded-2xl md:rounded-3xl border border-white/10 flex items-center relative overflow-hidden group mb-4"
                    >
                        <div className={`absolute inset-y-2 w-[calc(50%-8px)] bg-orange-600 rounded-xl md:rounded-2xl transition-all duration-500 ease-in-out ${billing === 'annually' ? 'left-[calc(50%+4px)]' : 'left-2'}`} />
                        <button 
                            onClick={() => setBilling("monthly")}
                            className={`relative px-6 md:px-12 py-3 md:py-4 rounded-xl md:rounded-2xl text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] transition-colors z-10 ${
                                billing === "monthly" ? "text-white" : "text-white/30 hover:text-white/60"
                            }`}
                        >
                            Monthly_Node
                        </button>
                        <button 
                            onClick={() => setBilling("annually")}
                            className={`relative px-6 md:px-12 py-3 md:py-4 rounded-xl md:rounded-2xl text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] transition-colors z-10 ${
                                billing === "annually" ? "text-white" : "text-white/30 hover:text-white/60"
                            }`}
                        >
                            Annual_Cluster
                        </button>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-0 md:gap-4 lg:gap-8">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                            className={`relative flex flex-col transition-all duration-700 overflow-hidden min-h-[auto] md:min-h-[550px] ${
                                plan.highlight 
                                    ? "bg-orange-600 z-20 md:scale-105 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_0_80px_rgba(234,88,12,0.3)]" 
                                    : "bg-[#0d0d0c] border border-white/5 rounded-[2rem] md:rounded-[2.5rem] group"
                            }`}
                        >
                            {/* Card Content */}
                            <div className="p-8 md:p-10 flex flex-col h-full">
                                <div className="mb-8">
                                    <h3 className={`text-3xl md:text-4xl font-black tracking-tighter uppercase mb-4 ${plan.highlight ? 'text-black' : 'text-white'}`}>
                                        {plan.name}_<br />
                                        <span className={plan.highlight ? 'text-white' : 'text-orange-600'}>CLUSTER</span>
                                    </h3>
                                    <p className={`text-[10px] font-bold uppercase tracking-widest max-w-[180px] leading-relaxed ${plan.highlight ? 'text-black/60' : 'text-white/30'}`}>
                                        {plan.description}
                                    </p>
                                </div>

                                <div className="mb-10">
                                    <div className="flex items-baseline gap-2 mb-2">
                                        <span className={`text-6xl md:text-7xl font-black tracking-tighter leading-[0.7] ${plan.highlight ? 'text-white' : 'text-white'}`}>
                                            <span className="text-2xl align-top mr-1 font-mono">$</span>
                                            {billing === "monthly" ? plan.price.monthly : plan.price.annual}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-12 h-[2px] ${plan.highlight ? 'bg-black/20' : 'bg-orange-600/30'}`} />
                                        <span className={`font-mono text-[10px] font-black uppercase tracking-widest ${plan.highlight ? 'text-black/40' : 'text-white/20'}`}>
                                            SYNC_MONTHLY_DEBIT
                                        </span>
                                    </div>
                                </div>

                                <ul className="space-y-4 mb-10 flex-grow">
                                    {plan.features.slice(0, 5).map((feature, j) => (
                                        <li key={j} className="flex items-center gap-4">
                                            <div className={`w-1.5 h-1.5 rounded-full ${plan.highlight ? 'bg-black' : 'bg-orange-600'}`} />
                                            <span className={`text-[10px] font-black uppercase tracking-widest leading-none ${plan.highlight ? 'text-white' : 'text-white'}`}>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="space-y-4">
                                    {plan.name === "Enterprise" ? (
                                        <a
                                            href="#contact"
                                            className="w-full py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 bg-orange-600 text-white hover:bg-white hover:text-orange-600 shadow-xl"
                                        >
                                            Contact Sales <ArrowUpRight className="w-5 h-5" />
                                        </a>
                                    ) : (
                                        <a
                                            href={billing === "monthly" ? plan.stripeLinks.monthly : plan.stripeLinks.annual}
                                            className={`w-full py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 shadow-xl ${
                                                plan.highlight 
                                                    ? "bg-white text-black hover:bg-black hover:text-white" 
                                                    : "bg-white/[0.03] text-white border border-white/10 hover:bg-orange-600 hover:border-orange-600"
                                            }`}
                                        >
                                            Get Started <ArrowUpRight className="w-5 h-5" />
                                        </a>
                                    )}
                                    
                                    <p className={`text-center font-mono text-[8px] font-black uppercase tracking-widest opacity-30 ${plan.highlight ? 'text-black' : 'text-white'}`}>
                                        SECURED_BY_STRIPE
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal Components */}
            <PricingModal 
                plan={selectedPlan} 
                isOpen={!!selectedPlan} 
                onClose={() => setSelectedPlan(null)} 
                billing={billing}
            />

            {/* Background Pattern Decal */}
            <div className="absolute -bottom-20 -left-20 opacity-[0.03] pointer-events-none select-none overflow-hidden blur-sm">
                <span className="text-[30rem] font-black text-white tracking-tighter leading-none">ALPHA</span>
            </div>
        </section>
    );
};

export default PricingSection;
