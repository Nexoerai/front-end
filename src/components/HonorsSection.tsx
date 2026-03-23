import { motion } from "framer-motion";

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

const awards = [
  {
    title: "NVIDIA RTX",
    sub: "Certified Architecture",
    icon: "M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z",
  },
  {
    title: "SOC 2 Type II",
    sub: "Enterprise Security",
    icon: "M12 2L2 7L12 12L22 7L12 2ZM2 17L12 22L22 17M2 12L12 17L22 12",
  },
  {
    title: "Gartner MQ",
    sub: "AI Visionary",
    icon: "M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22ZM9 12L11 14L15 10",
  },
  {
    title: "Azure Hub",
    sub: "Top Tier Partner",
    icon: "M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 4C14.76 4 17.21 5.3 18.78 7.32C18.14 7.82 16.76 8.5 14.5 8.5C12.24 8.5 10.31 7.36 9.34 5.65C10.15 4.62 11.01 4 12 4Z",
  },
  {
    title: "IDC Market",
    sub: "AI Excellence",
    icon: "M12 2L14.4 9.2H22L15.8 13.8L18.2 21L12 16.4L5.8 21L8.2 13.8L2 9.2H9.6L12 2Z",
  },
];

const HonorsSection = () => {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={spring}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary mb-4 block">GLOBAL VALIDATION</span>
          <h2 className="font-mono text-4xl md:text-6xl text-foreground font-black uppercase tracking-tighter">
            BENCH<br /><span className="text-primary">MARKS</span>
          </h2>
          <p className="font-mono text-[10px] text-muted-foreground mt-8 max-w-sm mx-auto uppercase tracking-widest leading-relaxed">
            NEXOER<span className="text-primary font-black">AI</span> ARCHITECTURE HAS BEEN VALIDATED BY INDUSTRY LEADERS IN GPU-ACCELERATED INTELLIGENCE.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-12 md:mt-20"
        >
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary))" }}
              transition={spring}
              className="w-28 h-28 md:w-32 md:h-32 rounded-sm glass-strong border border-white/10 flex flex-col items-center justify-center cursor-pointer group p-3 md:p-4"
            >
              <div className="w-10 h-10 mb-4 flex items-center justify-center text-primary/40 group-hover:text-primary transition-all duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d={award.icon} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-mono text-[8px] font-black uppercase tracking-widest text-foreground text-center line-clamp-1">{award.title}</span>
              <span className="font-mono text-[6px] uppercase tracking-widest text-muted-foreground mt-1 group-hover:text-primary transition-colors text-center">{award.sub}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HonorsSection;
