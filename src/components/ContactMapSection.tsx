import { motion } from "framer-motion";

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

const ContactMapSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-muted-foreground mb-16"
        >
          [It's working time]
        </motion.p>

        {/* Dotted world map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.2 }}
          className="relative max-w-4xl mx-auto mb-16"
        >
          <svg viewBox="0 0 800 400" className="w-full opacity-30" fill="none">
            {Array.from({ length: 50 }, (_, row) =>
              Array.from({ length: 100 }, (_, col) => {
                const x = col * 8 + 4;
                const y = row * 8 + 4;
                const isLand =
                  (col > 8 && col < 30 && row > 6 && row < 25 && Math.random() > 0.35) ||
                  (col > 18 && col < 30 && row > 25 && row < 42 && Math.random() > 0.45) ||
                  (col > 40 && col < 55 && row > 6 && row < 18 && Math.random() > 0.35) ||
                  (col > 42 && col < 58 && row > 16 && row < 38 && Math.random() > 0.45) ||
                  (col > 52 && col < 80 && row > 6 && row < 30 && Math.random() > 0.35) ||
                  (col > 72 && col < 88 && row > 28 && row < 42 && Math.random() > 0.45);
                return isLand ? (
                  <circle key={`${row}-${col}`} cx={x} cy={y} r="1.5" fill="hsl(var(--muted-foreground))" />
                ) : null;
              })
            )}
          </svg>

          {/* Location pins */}
          {[
            { x: "14%", y: "30%" },
            { x: "48%", y: "40%" },
            { x: "55%", y: "20%" },
            { x: "75%", y: "50%" },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="absolute"
              style={{ left: pos.x, top: pos.y }}
            >
              <div className="relative pulse-ring">
                <svg width="18" height="26" viewBox="0 0 20 28" fill="none">
                  <path d="M10 0C4.48 0 0 4.48 0 10C0 17.5 10 28 10 28C10 28 20 17.5 20 10C20 4.48 15.52 0 10 0ZM10 13.5C8.07 13.5 6.5 11.93 6.5 10C6.5 8.07 8.07 6.5 10 6.5C11.93 6.5 13.5 8.07 13.5 10C13.5 11.93 11.93 13.5 10 13.5Z" fill="hsl(var(--primary))" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed"
        >
          We're eager to learn about your goals. Contact us today for a free consultation and discover how we can drive real results.
        </motion.p>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 glass rounded-full px-8 py-4 text-sm font-medium uppercase tracking-widest text-foreground"
        >
          contact for work
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.a>
      </div>
    </section>
  );
};

export default ContactMapSection;
