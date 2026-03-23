import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Clock, User, ChevronLeft, ChevronRight, Tag, Terminal } from "lucide-react";
import { Link } from "react-router-dom";

import { blogPosts } from "@/utils/blogData";

const BlogSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const bgY = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section id="blog" ref={containerRef} className="bg-[#050505] relative overflow-hidden py-24 md:py-32 px-6">
      {/* Tactical Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none gpu-accelerated">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-orange-600/10 blur-[150px] rounded-full" />
      </motion.div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Advanced Header - Branded to Nexoer */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-20 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="w-12 h-px bg-orange-600" />
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-orange-600 font-black tracking-[0.5em] uppercase leading-none">KNOWLEDGE_ARCHIVE_ACCESS</span>
                <span className="font-mono text-[7px] text-white/20 font-black tracking-[0.4em] uppercase mt-1">SESSION: ENCRYPTED_STABLE</span>
              </div>
            </div>
            <h2 className="text-3xl sm:text-6xl md:text-8xl font-black text-white uppercase tracking-tight leading-[0.85]">
              Technical<br />
              <span className="text-orange-600">Journals</span>
            </h2>
          </motion.div>

          <div className="flex items-center gap-12 lg:text-right">
             <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-xs hidden md:block"
            >
              <p className="text-[11px] text-white/30 font-black uppercase tracking-tight leading-loose border-r border-orange-600/30 pr-6 py-1">
                DECRYPTING THE FUTURE OF NEURAL SYSTEMS AND AUTONOMOUS INTELLIGENCE ARCHITECTURES.
              </p>
            </motion.div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => scroll("left")}
                className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center text-white/30 hover:text-orange-600 hover:border-orange-600/20 transition-all active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scroll("right")}
                className="w-12 h-12 rounded-full border border-white/5 bg-white/[0.02] flex items-center justify-center text-white/30 hover:text-orange-600 hover:border-orange-600/20 transition-all active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-12 snap-x snap-mandatory"
        >
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-full md:min-w-[400px] lg:min-w-[420px] bg-[#0a0a09] border border-white/5 rounded-2xl overflow-hidden group snap-start flex flex-col relative"
            >
              <Link to={`/blog/${post.id}`} className="absolute inset-0 z-20" />
              
              {/* Image Module */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                   <div className="bg-orange-600 text-white px-3 py-1 font-mono text-[9px] font-black tracking-widest uppercase">
                      {post.category}
                   </div>
                </div>
                
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-transparent to-transparent opacity-90" />
                
                <div className="absolute bottom-4 right-4 z-10">
                   <div className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange-600 group-hover:border-orange-600/30 transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                   </div>
                </div>
              </div>

              {/* Content Module */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-mono text-[9px] text-white/20 font-bold uppercase tracking-widest">{post.date}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600/30" />
                    <span className="font-mono text-[9px] text-white/20 font-bold uppercase tracking-widest">{post.readTime} READ</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-none mb-4 group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[11px] md:text-[12px] text-white/40 font-medium leading-relaxed mb-6 md:mb-8 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-orange-600/10 border border-orange-600/20 flex items-center justify-center">
                         <User className="w-4 h-4 text-orange-600" />
                      </div>
                      <span className="font-mono text-[9px] text-white font-black uppercase tracking-widest">{post.author}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Terminal className="w-3 h-3 text-white/10" />
                      <span className="font-mono text-[8px] text-white/10 uppercase tracking-widest">ENCRYPTED_FEED</span>
                   </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;
