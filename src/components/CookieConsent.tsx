import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Cookie, X, CheckSquare, Info } from "lucide-react";
import { Link } from "react-router-dom";

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("nexoer_cookie_consent");
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("nexoer_cookie_consent", "accepted");
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:bottom-8 z-[999] md:max-w-md w-full"
                >
                    <div className="relative bg-[#0a0a09] border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden group">
                        {/* Technical Edge Glow */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-orange-600/30 blur-sm" />
                        
                        <div className="flex flex-col gap-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-orange-600/10 border border-orange-600/20 flex items-center justify-center rounded-lg text-orange-600">
                                        <Cookie className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-black uppercase text-sm tracking-tighter">Tracking_Nodes</h4>
                                        <p className="text-[10px] text-white/30 font-mono font-black uppercase tracking-widest">Protocol_Active</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setIsVisible(false)}
                                    className="text-white/20 hover:text-white transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <p className="text-[11px] text-white/40 font-bold uppercase leading-relaxed tracking-tight">
                                Nexoer AI utilizes neural-tracking nodes to optimize mission control performance and provide real-time strategic insights. By continuing, you authorize cluster-sync operations.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={handleAccept}
                                    className="flex-1 bg-orange-600 hover:bg-white text-white hover:text-black py-3 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all shadow-[0_0_20px_rgba(234,88,12,0.2)] flex items-center justify-center gap-2"
                                >
                                    <CheckSquare className="w-3 h-3" />
                                    ACCEPT_NODES
                                </button>
                                <Link
                                    to="/cookie-policy"
                                    onClick={() => setIsVisible(false)}
                                    className="flex-1 bg-white/5 border border-white/10 hover:bg-white/10 text-white/60 hover:text-white py-3 px-6 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all flex items-center justify-center gap-2"
                                >
                                    <Info className="w-3 h-3" />
                                    VIEW_POLICY
                                </Link>
                            </div>
                        </div>

                        {/* Background Code Fragment */}
                        <div className="absolute -bottom-1 -right-1 opacity-[0.03] pointer-events-none select-none">
                            <pre className="text-[6px] font-mono text-white leading-none">
                                {`{
  "node_id": "0xCOOKIE",
  "status": "Awaiting_Consent",
  "sync": true
}`}
                            </pre>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CookieConsent;
