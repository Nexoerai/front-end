import { motion } from "framer-motion";

const partners = [
  { name: "NVIDIA", icon: "M12 2L2 7L12 12L22 7L12 2ZM2 17L12 22L22 17M2 12L12 17L22 12" },
  { name: "Azure", icon: "M12 21L1 18V6L12 3L23 6V18L12 21Z" },
  { name: "Oracle", icon: "M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" },
  { name: "AWS", icon: "M3 18L12 6L21 18" },
  { name: "Snowflake", icon: "M12 2L2 7L12 12L22 7L12 2Z" },
  { name: "MongoDB", icon: "M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" },
];

const PartnersBar = () => {
  return (
    <section className="py-10 border-t border-b border-border overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-6 md:gap-12"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap">Our Partners:</span>
          <div className="flex items-center gap-8 md:gap-14 overflow-hidden flex-wrap justify-center">
            {partners.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 group cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-muted-foreground/40 group-hover:text-primary transition-colors">
                  <path d={p.icon} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-base font-display tracking-wider text-muted-foreground/50 group-hover:text-foreground transition-colors">
                  {p.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersBar;
