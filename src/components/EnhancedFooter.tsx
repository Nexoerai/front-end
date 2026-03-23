import { motion } from "framer-motion";
import { ArrowUp, Twitter, Linkedin, Mail, Phone, MapPin, Send, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const EnhancedFooter = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-[#050505] pt-8 overflow-hidden border-t border-white/5">
            {/* Hyper-Compact Wave Architecture */}
            <div className="relative">
                {/* Main Curve - Tightened for better flow */}
                <div className="absolute top-0 left-0 w-full lg:w-[38%] h-full bg-orange-600 rounded-b-[2.5rem] lg:rounded-b-none lg:rounded-br-[15rem] z-0 shadow-2xl" />
                
                {/* Visual Accent */}
                <div className="absolute top-8 lg:top-0 left-[8%] lg:left-[30%] w-[10%] lg:w-[12%] h-[240px] lg:h-full bg-orange-700/30 lg:bg-orange-700/50 -skew-x-[20deg] z-0" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-stretch">
                        {/* Brand Hub - Compact Tier */}
                        <div className="lg:w-[38%] py-12 md:py-8 lg:py-14 text-white">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="text-center lg:text-left"
                            >
                                <div className="flex flex-col lg:flex-row items-center gap-3 mb-8">
                                    <div className="w-40 h-40 flex items-center justify-center">
                                         <img src="/pics/logofooter.png" alt="NexoerAI Logo" className="w-full h-full object-contain filter brightness-110 saturate-150 drop-shadow-[0_0_20px_rgba(234,88,12,0.3)]" />
                                    </div>
                                </div>
                                
                                <p className="text-[12px] text-white/90 lg:text-white/80 font-bold uppercase tracking-widest leading-[1.6] max-w-[280px] mx-auto lg:mx-0 mb-10">
                                    NexoerAI InsightCore 2.0 transforms complex business data into actionable insights with AI intelligence.
                                </p>

                                <div className="inline-flex flex-col gap-4 text-left w-fit mx-auto lg:mx-0">
                                    
                                    <Link 
                                        to="/nexorai" 
                                        className="mt-8 flex items-center justify-between w-full lg:w-auto px-8 py-4 bg-white text-[#050505] font-black uppercase tracking-[0.3em] text-[11px] rounded-sm hover:bg-orange-600 hover:text-white transition-all group relative overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_rgba(234,88,12,0.4)]"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                                        <span className="relative z-10 flex items-center gap-1">
                                            NEXOER<span className="text-orange-600 group-hover:text-black transition-colors">AI</span>
                                            <span className="font-mono text-[7px] tracking-widest text-black/40 group-hover:text-white/40 ml-2 border border-black/10 group-hover:border-white/20 px-1 py-0.5 rounded-sm transition-colors">CORE</span>
                                        </span>
                                        <div className="relative z-10 w-6 h-6 border border-black/10 group-hover:border-white/20 bg-black/5 group-hover:bg-black/10 rounded flex items-center justify-center ml-6 transition-colors">
                                            <ArrowUp className="w-3 h-3 rotate-45 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                        </div>
                                    </Link>
                                </div>
                            </motion.div>
                        </div>

                        {/* Navigation & Newsletter Hub */}
                        <div className="lg:w-[62%] py-12 lg:py-14 lg:pl-[10%] flex flex-col gap-12">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                                <div className="relative group">
                                    <h4 className="text-white text-[10px] font-black uppercase tracking-[0.4em] mb-6 pb-2 border-b border-white/5 group-hover:border-orange-600 transition-colors w-full">Navigation</h4>
                                    <ul className="space-y-4">
                                        {[
                                            { name: "Home", link: "/" },
                                            { name: "Features", link: "/#solutions" },
                                            { name: "How It Works", link: "/#how-it-works" },
                                            { name: "Blog", link: "/#blog" }
                                        ].map((item) => (
                                            <li key={item.name}>
                                                <a href={item.link} className="text-white/30 text-[9px] font-black uppercase tracking-widest hover:text-orange-600 transition-all inline-flex items-center gap-2 group/link">
                                                    <div className="w-1 h-1 rounded-full bg-white/5 group-hover/link:bg-orange-600 transition-colors" />
                                                    {item.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="relative group">
                                    <h4 className="text-white text-[10px] font-black uppercase tracking-[0.4em] mb-6 pb-2 border-b border-white/5 group-hover:border-orange-600 transition-colors w-full">Company</h4>
                                    <ul className="space-y-4">
                                        {[
                                            { name: "About Us", link: "/#about" },
                                            { name: "Pricing", link: "/#pricing" },
                                            { name: "Use Cases", link: "/#use-cases" },
                                            { name: "FAQ", link: "/#faq" },
                                            { name: "Contact", link: "/#contact" }
                                        ].map((item) => (
                                            <li key={item.name}>
                                                <a href={item.link} className="text-white/30 text-[9px] font-black uppercase tracking-widest hover:text-orange-600 transition-all inline-flex items-center gap-2 group/link">
                                                    <div className="w-1 h-1 rounded-full bg-white/5 group-hover/link:bg-orange-600 transition-colors" />
                                                    {item.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Newsletter Integrated */}
                                <div className="col-span-2 md:col-span-1">
                                    <h4 className="text-white text-[10px] font-black uppercase tracking-[0.4em] mb-6 pb-2 border-b border-white/5 w-full">Intel_Gathering</h4>
                                    <p className="text-white/30 text-[9px] font-black uppercase tracking-widest mb-4 leading-relaxed">
                                        Subscribe to global neural updates.
                                    </p>
                                    <div className="relative group">
                                        <input 
                                            type="email" 
                                            placeholder="EMAIL_ADDR"
                                            className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-2.5 text-[10px] font-mono text-white placeholder:text-white/10 focus:outline-none focus:border-orange-600 transition-all"
                                        />
                                        <button className="absolute right-2 top-1/2 -translate-y-1/2 text-white/20 hover:text-orange-600 transition-colors">
                                            <Send className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex justify-end mt-auto">
                                <button 
                                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                    className="w-10 h-10 bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/20 rounded-lg hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all active:scale-95"
                                >
                                    <ArrowUp className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tactical Branding Bar - Dark Version */}
            <div className="bg-[#0a0a09] py-3 relative z-10 border-t border-white/5 group">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex items-center gap-2 bg-black/40 md:bg-black/20 p-2 rounded-full px-4">
                           {[
                                { icon: <Twitter className="w-4 h-4" />, url: "https://x.com/Nexoerai" },
                                { icon: <Facebook className="w-4 h-4" />, url: "https://www.facebook.com/Nexoerai/" },
                                { icon: <Youtube className="w-4 h-4" />, url: "https://www.youtube.com/@Nexoerai" },
                                { icon: <Linkedin className="w-4 h-4 ml-1" />, url: "#" }, // Placeholder for LinkedIn with requested 'space' (ml-1)
                                { icon: (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.411-5.986 1.411-5.986s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.621 0 11.983-5.363 11.983-11.987C24 5.367 18.638 0 12.017 0z" />
                                    </svg>
                                  ), url: "https://www.pinterest.com/Nexoerai/" }
                           ].map((item, i) => (
                                <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center text-white/30 hover:text-orange-600 transition-all scale-90 hover:scale-110 hover:bg-white/5">
                                    {item.icon}
                                </a>
                           ))}
                        </div>
                        <p className="text-white/20 text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] text-center md:text-left">
                            © {currentYear} NEXOER_UNIT // SECURED_PROTOCOLS
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-2 md:mt-0">
                        <Link to="/privacy" className="text-white/10 text-[7px] md:text-[8px] font-black uppercase tracking-widest hover:text-orange-600 transition-colors">
                            Privacy_Protocol
                        </Link>
                        <Link to="/terms" className="text-white/10 text-[7px] md:text-[8px] font-black uppercase tracking-widest hover:text-orange-600 transition-colors">
                            Terms_of_Service
                        </Link>
                        <Link to="/cookie-policy" className="text-white/10 text-[7px] md:text-[8px] font-black uppercase tracking-widest hover:text-orange-600 transition-colors">
                            Cookie_Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default EnhancedFooter;
