import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Home, ChevronRight, Terminal, Cpu, Ghost } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 overflow-hidden relative">
      {/* Background Glitch Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="absolute inset-x-0 h-px bg-orange-600 animate-pulse top-1/4" />
        <div className="absolute inset-x-0 h-px bg-orange-600 animate-pulse top-3/4" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.1)_0,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {/* Advanced HUD Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-white/5 bg-white/[0.01] backdrop-blur-3xl p-8 md:p-16 rounded-sm relative overflow-hidden group shadow-2xl"
        >
          {/* Decorative Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange-600/30" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-orange-600/30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-orange-600/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-orange-600/30" />

          <div className="flex flex-col items-center text-center">
             <div className="relative mb-8">
               <motion.div
                 animate={{ 
                   y: [0, -5, 0],
                   rotate: [0, 2, -2, 0]
                 }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="relative z-10"
               >
                 <Ghost className="w-24 h-24 text-orange-600 opacity-80" />
               </motion.div>
               <div className="absolute inset-0 bg-orange-600/20 blur-3xl rounded-full" />
             </div>

             <h1 className="text-7xl md:text-8xl lg:text-[10rem] font-black text-white leading-none tracking-tighter mb-4 select-none">
               404
             </h1>
             
             <div className="flex items-center gap-3 mb-8">
                <Terminal className="w-4 h-4 text-orange-600" />
                <span className="font-mono text-[10px] text-orange-600 font-black tracking-[0.4em] uppercase">ERR_PATH_DE-SYNCHRONIZED</span>
             </div>

             <p className="text-white/40 font-medium text-lg md:text-xl max-w-md leading-relaxed mb-12 uppercase tracking-tight">
               THE SYSTEM WAS UNABLE TO LOCATE THE REQUESTED NODE. THE ARCHIVE MIGHT BE ENCRYPTED OR TEMPORARILY OFFLINE.
             </p>

             <Link to="/" className="group relative">
                <div className="absolute inset-0 bg-orange-600 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative bg-orange-600 text-white px-10 py-5 font-black uppercase tracking-[0.3em] text-[10px] flex items-center gap-4 hover:bg-orange-700 transition-all active:scale-95">
                  <Home className="w-4 h-4" />
                  RETURN_TO_COMMAND_CENTER
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
             </Link>
          </div>

          {/* Metadata Footer */}
          <div className="mt-16 pt-8 border-t border-white/5 grid grid-cols-2 gap-8 text-left">
             <div className="space-y-1">
                <span className="font-mono text-[7px] text-white/20 block uppercase tracking-widest font-black">NODE_LOC</span>
                <span className="font-mono text-[9px] text-white/40 uppercase truncate block">{location.pathname}</span>
             </div>
             <div className="space-y-1 text-right">
                <span className="font-mono text-[7px] text-white/20 block uppercase tracking-widest font-black">SYSTEM_STAT</span>
                <span className="font-mono text-[9px] text-orange-600 uppercase font-black">PROTOCOL_VOID</span>
             </div>
          </div>
        </motion.div>

        {/* Floating Decals */}
        <div className="mt-8 flex justify-between px-4 opacity-10">
           <Cpu className="w-6 h-6 text-white" />
           <span className="font-mono text-[8px] text-white tracking-[1em] uppercase">NEXOER_INFRASTRUCTURE_RECOVERY</span>
           <AlertTriangle className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
};

export default NotFound;
