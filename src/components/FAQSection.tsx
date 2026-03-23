import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, ArrowRight, MessageSquare, Terminal, HelpCircle } from "lucide-react";

const faqs = [
    {
        id: "01",
        question: "What is NexoerAI InsightCore 2.0 and how does it benefit our organization?",
        answer: "NexoerAI is an AI-powered analytical intelligence platform designed to help organizations transform large volumes of business data into actionable insights. It benefits businesses by automating complex data analysis processes, identifying performance trends, and delivering predictive intelligence."
    },
    {
        id: "02",
        question: "How does NexoerAI InsightCore 2.0 integrate with existing business systems?",
        answer: "NexoerAI is built to seamlessly integrate with a wide range of enterprise systems, including databases, analytics tools, and operational platforms. This ensures organizations can unify their data sources without disrupting existing workflows."
    },
    {
        id: "03",
        question: "What makes NexoerAI InsightCore 2.0 different from traditional analytics platforms?",
        answer: "Unlike traditional tools focused on visualization, NexoerAI applies advanced AI to interpret data, detect patterns, and generate predictive insights, moving beyond static dashboards to deeper analytical intelligence."
    },
    {
        id: "04",
        question: "Is NexoerAI InsightCore 2.0 suitable for both SMEs and large enterprises?",
        answer: "Yes, NexoerAI is designed with a scalable architecture that supports both small and medium-sized enterprises as well as large organizations, with a flexible SaaS-based deployment model."
    },
    {
        id: "05",
        question: "How does the platform support real-time decision-making?",
        answer: "InsightCore 2.0 processes data continuously and delivers real-time insights through dynamic dashboards and automated reports, enabling decision-makers to respond to changes instantly."
    },
    {
        id: "06",
        question: "What kind of insights can businesses expect from NexoerAI InsightCore 2.0?",
        answer: "Organizations can expect performance trends, operational inefficiencies, predictive forecasts, and anomaly detection, providing clarity for improving efficiency and identifying growth opportunities."
    },
    {
        id: "07",
        question: "How secure is the data processed by NexoerAI InsightCore 2.0?",
        answer: "Data security is a core component, featuring enterprise-grade security protocols ensuring sensitive business data is protected throughout ingestion, processing, and analysis stages."
    }
];

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<string | null>("01");

    return (
        <section id="faq" className="py-32 bg-[#050505] relative overflow-hidden border-t border-white/[0.03]">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white rounded-full animate-[spin_60s_linear_infinite]" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
                    
                    {/* Left Column: Questions List */}
                    <div className="lg:col-span-5 space-y-12">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 mb-6"
                            >
                                <HelpCircle className="w-4 h-4 text-orange-600" />
                                <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-orange-600">SYSTEM_QUERY_LOGS</span>
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none mb-4"
                            >
                                Turning Complexity<br />
                                <span className="text-orange-600">Into Clarity</span>
                            </motion.h2>
                            <p className="text-white/40 font-medium text-sm md:text-base uppercase tracking-tight max-w-md">
                                InsightCore 2.0 empowers decision-makers with deep analytical intelligence and predictive forecasts.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <motion.div 
                                    key={faq.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`group rounded-2xl border transition-all duration-300 ${
                                        openIndex === faq.id 
                                            ? "bg-orange-600 border-orange-600" 
                                            : "bg-white/[0.02] border-white/5 hover:border-orange-600/30"
                                    }`}
                                >
                                    <button 
                                        onClick={() => setOpenIndex(openIndex === faq.id ? null : faq.id)}
                                        className="w-full px-5 md:px-6 py-4 md:py-5 flex items-center justify-between gap-4 text-left"
                                    >
                                        <div className="flex items-center gap-4 md:gap-6">
                                            <span className={`font-mono text-[10px] md:text-[11px] font-black transition-colors ${
                                                openIndex === faq.id ? "text-white" : "text-orange-600"
                                            }`}>
                                                {faq.id}
                                            </span>
                                            <span className={`text-xs md:text-sm font-black uppercase tracking-tight transition-colors ${
                                                openIndex === faq.id ? "text-white" : "text-white/70"
                                            }`}>
                                                {faq.question}
                                            </span>
                                        </div>
                                        <div className="shrink-0 transition-transform duration-300">
                                            {openIndex === faq.id ? <Minus className="w-3 md:w-4 h-3 md:h-4 text-white" /> : <Plus className="w-3 md:w-4 h-3 md:h-4 text-white/20" />}
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {openIndex === faq.id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-6 pb-6 pl-[4.5rem]">
                                                    <p className="text-white/80 font-medium text-xs leading-relaxed uppercase tracking-tight max-w-sm">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Middle Column: Featured Image Context */}
                    <div className="lg:col-span-4 lg:pt-20 order-last lg:order-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-square md:aspect-[3/4] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 group"
                        >
                            <img 
                                src="/ai_support_terminal_1773640010568.png" 
                                alt="Support Terminal" 
                                className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                            
                            {/* Rotating Text Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center p-8 z-20" style={{ pointerEvents: 'none' }}>
                                <div className="relative w-full aspect-square border-2 border-orange-600/20 rounded-full animate-[spin_20s_linear_infinite]">
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#050505] px-4 py-1 border border-orange-600/30 rounded-full font-mono text-[8px] text-orange-600 font-black tracking-widest uppercase">
                                        NEXOER_CORE_SUPPORT
                                    </div>
                                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#050505] px-4 py-1 border border-orange-600/30 rounded-full font-mono text-[8px] text-orange-600 font-black tracking-widest uppercase">
                                        LATENCY_OPTIMIZED
                                    </div>
                                </div>
                            </div>

                            <div className="absolute bottom-8 left-8 right-8 z-30">
                                <div className="p-6 bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/10">
                                    <Terminal className="w-5 h-5 text-orange-600 mb-4" />
                                    <p className="text-xs text-white font-black uppercase tracking-widest leading-relaxed">
                                        All support units are synchronized with neural core version 9.2. Real-time diagnostic logging active.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: CTA Cards */}
                    <div className="lg:col-span-3 lg:space-y-6 pt-0 lg:pt-32 space-y-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="p-6 md:p-8 bg-white/[0.03] rounded-[1.5rem] md:rounded-[2rem] border border-white/5 group hover:border-white/10 transition-all"
                        >
                            <h4 className="text-white/40 font-black text-[9px] md:text-[10px] uppercase tracking-widest mb-4">Support_Status</h4>
                            <p className="text-white text-base md:text-lg font-black uppercase tracking-tighter mb-6 md:mb-8 leading-[1.1]">
                                Still have technical synchronization questions?
                            </p>
                            <a href="#blog" className="flex items-center gap-3 text-white font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em] group/btn hover:text-orange-600 transition-colors w-fit">
                                Open Secure Journal <ArrowRight className="w-3 md:w-4 h-3 md:h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="p-6 md:p-8 bg-orange-600 rounded-[1.5rem] md:rounded-[2rem] group hover:shadow-[0_0_50px_rgba(234,88,12,0.3)] transition-all"
                        >
                            <div className="p-3 bg-white/20 rounded-xl w-fit mb-4 md:mb-6">
                                <MessageSquare className="w-5 md:w-6 h-5 md:h-6 text-white" />
                            </div>
                            <p className="text-white/80 font-black text-[9px] md:text-[10px] uppercase tracking-widest mb-4">Human_Liaison</p>
                            <p className="text-white text-lg md:text-xl font-black uppercase tracking-tighter mb-6 md:mb-8 leading-[1.1]">
                                Connect with a Solutions Architect for custom specs.
                            </p>
                            <a href="#contact" className="bg-white text-black px-5 md:px-6 py-3 md:py-4 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest flex items-center justify-between w-full hover:bg-black hover:text-white transition-all">
                                Meet Expert <ArrowRight className="w-3 md:w-4 h-3 md:h-4" />
                            </a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FAQSection;
