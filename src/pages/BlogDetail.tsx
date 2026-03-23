import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { blogPosts } from "@/utils/blogData";
import Header from "@/components/Header";
import EnhancedFooter from "@/components/EnhancedFooter";
import { ChevronLeft, Terminal, ShieldCheck, Share2, Activity, Maximize2, Cpu, Wifi, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const BlogDetail = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === id);
  const relatedPosts = blogPosts.filter((p) => p.id !== id).slice(0, 3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulated Neural Decryption Loader
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  if (!post) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <Terminal className="w-16 h-16 text-orange-600/20 mx-auto mb-8 animate-pulse" />
          <h1 className="text-4xl font-black text-white mb-4 uppercase">PROTOCOL_NOT_FOUND</h1>
          <Link to="/" className="text-orange-600 font-mono tracking-[0.5em] uppercase underline decoration-orange-600/30 underline-offset-8">INITIATE_CORE_RECOVERY</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-600/30 overflow-x-hidden">
      {/* PRE-LOADER / DECRYPTION SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center p-12"
          >
            <div className="relative w-24 h-24 mb-12">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                 className="absolute inset-0 border-t-2 border-orange-600 rounded-full"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-orange-600 animate-pulse" />
               </div>
            </div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-4"
            >
               <span className="font-mono text-[10px] text-orange-600 font-black tracking-[0.8em] uppercase animate-pulse">DECRYPTING_SIGNAL</span>
               <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2 }}
                    className="h-full bg-orange-600"
                  />
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Header />
      
      {/* Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-orange-600 z-[100] origin-left"
        style={{ scaleX: scaleProgress }}
      />

      <main className="relative">
        {/* HERO SECTION - RE-ALIGNED BELOW NAV */}
        <div className="relative pt-24 md:pt-32 lg:pt-40 min-h-[70vh] md:min-h-[90vh] overflow-hidden border-b border-white/5">
          {/* Immersive Image Mask */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={post.img} 
              alt={post.title} 
              className="w-full h-full object-cover grayscale opacity-30 contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(5,5,5,0.7)_100%)]" />
          </motion.div>

          <div className="container mx-auto px-6 relative z-10 flex flex-col justify-end min-h-[40vh] md:min-h-[50vh] pb-16 md:pb-24 lg:pb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-6xl"
            >
              <div className="flex items-center gap-6 mb-12">
                 <div className="bg-orange-600 text-white px-5 py-2 font-mono text-[11px] font-black tracking-[0.4em] uppercase shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                    {post.category}
                 </div>
                 <div className="h-px w-24 bg-white/10" />
                 <div className="flex items-center gap-3">
                    <Wifi className="w-4 h-4 text-orange-600 animate-pulse" />
                    <span className="font-mono text-[8px] text-white/40 tracking-[0.5em] uppercase font-black uppercase">SIGNAL_STRENGTH_LOCKED</span>
                 </div>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-8 md:mb-16">
                {post.title.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 === 1 ? "text-orange-600" : "text-white"}>
                    {word}{' '}
                  </span>
                ))}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 border-t border-white/10 pt-10 md:pt-16">
                 <div className="space-y-3">
                    <span className="font-mono text-[9px] text-white/20 block uppercase font-black tracking-[0.5em]">SYSTEM_STAMP</span>
                    <span className="text-[14px] font-black uppercase text-white/80">{post.date}</span>
                 </div>
                 <div className="space-y-3">
                    <span className="font-mono text-[9px] text-white/20 block uppercase font-black tracking-[0.5em]">LATENCY_SPEC</span>
                    <span className="text-[14px] font-black uppercase text-white/80">{post.readTime} MAX</span>
                 </div>
                 <div className="space-y-3">
                    <span className="font-mono text-[9px] text-white/20 block uppercase font-black tracking-[0.5em]">AUTH_UNIT</span>
                    <span className="text-[14px] font-black uppercase text-orange-600">{post.author}</span>
                 </div>
                 <div className="space-y-3">
                    <span className="font-mono text-[9px] text-white/20 block uppercase font-black tracking-[0.5em]">SEC_LEVEL</span>
                    <span className="text-[14px] font-black uppercase text-white/80">CLASS_AAA_ENCRYPTED</span>
                 </div>
              </div>
            </motion.div>
          </div>

          {/* Background Text Decal */}
          <div className="absolute bottom-10 right-0 opacity-5 pointer-events-none select-none overflow-hidden whitespace-nowrap">
             <span className="text-[12rem] font-black text-white uppercase tracking-tighter">NEXOER_CORE_ARCHIVE</span>
          </div>
        </div>

        {/* LONGFORM CONTENT INTEGRATION */}
        <div className="bg-[#050505] relative z-10 py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
              
              {/* Sticky Meta Bar - Left */}
              <aside className="lg:col-span-1 hidden lg:flex flex-col items-center sticky top-40 h-fit gap-12">
                 <div className="flex flex-col gap-6">
                    <button className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all group">
                       <Share2 className="w-5 h-5 text-white/20 group-hover:text-white" />
                    </button>
                    <button className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all group">
                       <Terminal className="w-5 h-5 text-white/20 group-hover:text-white" />
                    </button>
                 </div>
                 <div className="h-40 w-px bg-gradient-to-b from-orange-600/50 to-transparent" />
                 <span className="font-mono text-[8px] text-white/10 uppercase font-black tracking-[1em] rotate-90 whitespace-nowrap mb-12">DATA_INTEGRITY_STABLE</span>
              </aside>

              {/* Core Article Body */}
              <div className="lg:col-span-8">
                 <motion.div
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                 >
                    <Link to="/" className="inline-flex items-center gap-4 group mb-20 text-orange-600">
                       <div className="w-10 h-10 rounded-lg border border-orange-600/30 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all">
                          <ChevronLeft className="w-5 h-5" />
                       </div>
                       <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em]">INITIATE_CORE_SYNC</span>
                    </Link>

                    <div className="text-xl sm:text-2xl md:text-4xl text-white font-medium leading-relaxed border-l-2 md:border-l-4 border-orange-600 pl-6 md:pl-16 mb-16 md:24 opacity-90">
                       "{post.excerpt}"
                    </div>

                    <div className="text-white/60 text-lg md:text-xl leading-[1.8] space-y-12 whitespace-pre-line tracking-tight mb-24">
                       {post.content}
                    </div>

                    {/* Data Verification Module */}
                    <div className="p-10 md:p-16 bg-white/[0.01] border border-white/5 relative overflow-hidden group mb-24">
                       <div className="absolute inset-0 bg-orange-600/[0.02] -translate-x-full group-hover:translate-x-0 transition-transform duration-1000" />
                       <ShieldCheck className="w-16 h-16 text-orange-600/20 mb-8" />
                       <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-6">INTELLIGENCE_VALIDATION</h3>
                       <p className="font-mono text-[11px] text-white/40 leading-loose uppercase tracking-[0.2em] max-w-2xl mb-8">
                         THIS INTEL HAS BEEN CRITICALLY VALIDATED BY NEXOER NEURAL NODES. UNAUTHORIZED MODIFICATION OF THIS JOURNAL IS DETECTABLE VIA BLOCKCHAIN_LEDGER_0x8F.
                       </p>
                       <div className="flex flex-wrap gap-8 md:gap-12 font-mono text-[8px] text-white/20 font-black tracking-widest uppercase">
                          <div className="flex flex-col gap-2">
                             <span>HASH_KEY:</span>
                             <span className="text-orange-600">0xDA_v9.2_7719</span>
                          </div>
                          <div className="flex flex-col gap-2">
                             <span>NODE_SYNC:</span>
                             <span className="text-orange-600">FULLY_DECIPHERED</span>
                          </div>
                       </div>
                    </div>
                 </motion.div>
              </div>

              {/* Sidebar Info - Right */}
              <div className="lg:col-span-3 space-y-12 h-fit sticky top-40">
                 <div className="p-8 border border-white/5 bg-white/[0.01] rounded-2xl relative">
                    <div className="absolute -top-3 left-6 px-3 bg-[#050505] font-mono text-[8px] text-orange-600 font-black tracking-widest uppercase mb-4">
                       SYSTEM_TAGS
                    </div>
                    <div className="flex flex-col gap-4">
                       {["TRANSFORM_SYNC", "FP4_QUANTIZED", "NVIDIA_RTX", "AES_256", "SYNC_ARCH"].map(tag => (
                          <div key={tag} className="flex items-center justify-between group cursor-default border-b border-white/[0.03] pb-3 last:border-0">
                             <span className="font-mono text-[10px] text-white/40 group-hover:text-orange-600 transition-colors uppercase font-black uppercase">{tag}</span>
                             <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-orange-600 group-hover:shadow-[0_0_8px_rgba(234,88,12,0.8)] transition-all" />
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="p-8 bg-orange-600/5 border border-orange-600/10 rounded-2xl">
                    <Activity className="w-8 h-8 text-orange-600 mb-6" />
                    <h5 className="font-mono text-[9px] text-white/40 font-black uppercase tracking-[0.4em] mb-4">LIVE_PULSE</h5>
                    <div className="h-12 flex items-end gap-1 overflow-hidden opacity-40">
                       {[...Array(12)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{ height: ["4px", "24px", "8px"] }}
                            transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                            className="bg-orange-600 w-1.5 rounded-t-sm"
                          />
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* RELATED ARTICLES HUB */}
        <section className="bg-[#080808] py-24 md:py-32 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-baseline justify-between gap-12 mb-20">
               <div className="flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-px bg-orange-600" />
                    <span className="font-mono text-[11px] text-orange-600 font-black tracking-[0.4em] uppercase">NEURAL_CONNECTIONS</span>
                  </div>
                  <h2 className="text-4xl md:text-7xl font-black text-white leading-none uppercase tracking-tighter">
                    Related<br />
                    <span className="text-orange-600">Journal_Entries</span>
                  </h2>
               </div>
               <Link to="/" className="font-mono text-[10px] text-white/30 hover:text-orange-600 uppercase tracking-widest font-black transition-all">ACCESS_ALL_PROTOCOLS</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12">
               {relatedPosts.map((rPost, i) => (
                  <motion.article
                    key={rPost.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-[#0a0a09] border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative h-full flex flex-col"
                  >
                    <Link to={`/blog/${rPost.id}`} className="absolute inset-0 z-20" />
                    <div className="relative aspect-[16/10] overflow-hidden">
                       <img 
                         src={rPost.img} 
                         alt={rPost.title} 
                         className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-transparent to-transparent " />
                       <div className="absolute bottom-6 left-6 z-10">
                          <span className="font-mono text-[9px] text-orange-600 font-black tracking-widest uppercase mb-2 block">ENTRY_{rPost.id}</span>
                          <h3 className="text-xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-orange-600 transition-colors">{rPost.title}</h3>
                       </div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col justify-between">
                       <p className="text-[12px] text-white/40 font-medium line-clamp-2 leading-relaxed mb-8">
                         {rPost.excerpt}
                       </p>
                       <div className="flex items-center justify-between pt-6 border-t border-white/5">
                          <div className="flex flex-col gap-1">
                             <span className="font-mono text-[8px] text-white/20 uppercase font-black">STAMP</span>
                             <span className="font-mono text-[9px] text-white/40 uppercase font-black">{rPost.date}</span>
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-white/10 group-hover:text-orange-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                       </div>
                    </div>
                  </motion.article>
               ))}
            </div>
          </div>
        </section>

      </main>

      <EnhancedFooter />
    </div>
  );
};

export default BlogDetail;
