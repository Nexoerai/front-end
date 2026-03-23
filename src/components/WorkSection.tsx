import { motion } from "framer-motion";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

const projects = [
  { img: project1, title: "Flavor Dashboard", tag: "Web Design" },
  { img: project2, title: "Papillon Brand", tag: "Branding" },
  { img: project3, title: "FinTrack App", tag: "Mobile App" },
  { img: project4, title: "Shopeles Portfolio", tag: "Art Direction" },
];

const WorkSection = () => {
  return (
    <section id="works" className="py-24 md:py-32">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-primary mb-4 block">Portfolio</span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground">OUR WORK</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={spring}
            className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest text-primary font-medium"
          >
            View All
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="overflow-hidden aspect-[4/3]">
                <motion.img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={spring}
                />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-2xl text-card-foreground">{p.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">{p.tag}</span>
                </div>
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
