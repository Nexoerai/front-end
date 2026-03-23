import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Wifi, Shield, LayoutDashboard } from "lucide-react";
import heroFace from "@/assets/hero-face.png";

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

const navItems = [
  { label: "Solutions", href: "#solutions" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring, delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 gpu-accelerated ${scrolled ? "bg-background/90 backdrop-blur-xl py-0 border-b border-white/5" : "bg-transparent py-2 md:py-4"
          }`}
      >
        <div className="container mx-auto px-4 md:px-12">
          <div className="flex items-center justify-between relative h-16 md:h-20">
            {/* Left: Animated Menu Trigger */}
            <div className="flex items-center z-20">
              <button
                onClick={() => setMobileOpen(true)}
                className="group flex items-center gap-3 md:gap-4 focus:outline-none"
              >
                <div className="relative w-8 h-8 flex flex-col justify-center gap-1.5 items-start">
                  <motion.div
                    animate={mobileOpen ? { rotate: 45, y: 4, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                    className="h-[2px] bg-white rounded-full transition-all group-hover:bg-orange-600"
                  />
                  <motion.div
                    animate={mobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                    className="h-[2px] w-2/3 bg-white/60 rounded-full transition-all group-hover:w-full group-hover:bg-white"
                  />
                  <motion.div
                    animate={mobileOpen ? { rotate: -45, y: -4, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                    className="h-[2px] bg-white rounded-full transition-all group-hover:bg-orange-600"
                  />
                </div>
                <span className="font-mono text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] text-white/40 group-hover:text-white transition-colors hidden xs:block">Tactical_Menu</span>
              </button>
            </div>

            {/* Center: Brand Logo - Refined Size */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10">
              <a href="/" className="group flex flex-col items-center">
                <div className="relative w-12 h-12 md:w-24 md:h-24 flex items-center justify-center transition-all duration-700 group-hover:scale-105">
                   <img src="/pics/logo.png" alt="NexoerAI Logo" className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(234,88,12,0.4)] group-hover:drop-shadow-[0_0_20px_rgba(234,88,12,0.7)] transition-all" />
                </div>
              </a>
            </div>

            {/* Right: Primary Action */}
            <div className="flex items-center z-20">
              <motion.a
                href="/#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-orange-600 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-orange-600/20 hover:shadow-orange-600/40 transition-all border border-orange-500/20 block"
              >
                NEXOERAI
              </motion.a>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="fixed inset-0 z-[60] bg-[#050505]/98 backdrop-blur-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden"
          >
            {/* Background Ambience Hub */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 blur-[120px] rounded-full" />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/[0.03] blur-[100px] rounded-full" />
            </div>

            {/* Header in overlay */}
            <div className="flex justify-between items-center mb-12 relative z-10 shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse" />
                <span className="font-mono text-[9px] font-black tracking-[0.6em] text-white/40 uppercase">System_Access_Protocol</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-white/40 hover:text-orange-600 hover:border-orange-600/20 transition-all group"
              >
                <span className="text-2xl font-light group-hover:rotate-90 transition-transform">×</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow items-center max-w-7xl mx-auto w-full">
              {/* Left Decor: Stats/Info */}
              <div className="hidden lg:flex lg:col-span-3 flex-col gap-10 opacity-30">
                <div className="border-l border-white/5 pl-6 py-1">
                  <span className="block font-mono text-[7px] text-white/20 uppercase tracking-widest mb-2 font-black">LATENCY_DATA</span>
                  <span className="block font-sans text-lg font-black text-white tracking-tighter">0.42ms <span className="text-orange-600">CORE</span></span>
                </div>
                <div className="border-l border-white/5 pl-6 py-1">
                  <span className="block font-mono text-[7px] text-white/20 uppercase tracking-widest mb-2 font-black">ACTIVE_NODE_CLUSTER</span>
                  <span className="block font-sans text-lg font-black text-white tracking-tighter">1,204 <span className="text-orange-600">UNIT</span></span>
                </div>
                <div className="border-l border-white/5 pl-6 py-1">
                  <span className="block font-mono text-[7px] text-white/20 uppercase tracking-widest mb-2 font-black">UPTIME_RELAY</span>
                  <span className="block font-sans text-lg font-black text-white tracking-tighter">99.98<span className="text-orange-600">%</span></span>
                </div>
              </div>

              {/* Center: Mega Links */}
              <nav className="lg:col-span-6 flex flex-col gap-2">
                {[
                  { l: "Home", s: "Baseline Core", h: "/" },
                  { l: "Features", s: "Neural Architectures", h: "/#solutions" },
                  { l: "How It Works", s: "System Deployment", h: "/#how-it-works" },
                  { l: "About Us", s: "The Intelligence Unit", h: "/#about" },
                  { l: "Contact", s: "Secure Est. Channel", h: "/#contact" }
                ].map((item, i) => (
                  <motion.a
                    key={item.l}
                    href={item.h}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => setMobileOpen(false)}
                    className="group relative flex items-center justify-between py-4 overflow-hidden"
                  >
                    <span className="font-sans text-2xl md:text-5xl lg:text-6xl font-black text-white/40 group-hover:text-white transition-all tracking-tighter group-hover:pl-4">
                      <span className="text-orange-600/30 group-hover:text-orange-600 text-[8px] md:text-[10px] align-top mr-4 md:mr-8 font-mono not-italic uppercase tracking-widest">UNIT_{i + 1}</span>
                      {item.l}
                    </span>
                    <span className="font-mono text-[8px] text-white/10 group-hover:text-orange-600 transition-all uppercase tracking-[0.4em] font-black hidden lg:block">
                      {item.s}
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* Right: Technical Image/Feed */}
              <div className="hidden lg:block lg:col-span-3 h-[320px] relative group">
                <div className="absolute inset-0 bg-[#0a0a09] border border-white/5 rounded-2xl overflow-hidden grayscale opacity-30 group-hover:opacity-60 transition-all duration-700 shadow-2xl">
                  <img src={heroFace} alt="Scanning" className="w-full h-full object-cover scale-110 group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  {/* Grid overlay */}
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-20">
                    {[...Array(36)].map((_, i) => <div key={i} className="border-[0.5px] border-white/10" />)}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer in overlay */}
            <div className="mt-auto pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 shrink-0">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[8px] text-white/20 uppercase font-black tracking-widest">Network_Terminal</span>
                <span className="font-mono text-[9px] font-black text-orange-600 uppercase flex items-center gap-2">
                  <div className="w-1 h-1 bg-orange-600 rounded-full animate-pulse" />
                  Secure_Channel_Active
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[8px] text-white/20 uppercase font-black tracking-widest">Protocol_ID</span>
                <span className="font-mono text-[9px] font-black text-white uppercase tracking-tighter">NEURAL_KERNEL_V.04</span>
              </div>
              <div className="col-span-2 text-right flex flex-col justify-end">
                <span className="font-mono text-[7px] text-white/10 uppercase font-black tracking-[0.4em]">© 2026 NEXOER_AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

