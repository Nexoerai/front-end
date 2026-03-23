import { motion } from "framer-motion";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";

const spring = { type: "spring" as const, duration: 0.4, bounce: 0 };

const members = [
  { img: team1, name: "Dr. Elena Vance", role: "AI Research Lead" },
  { img: team2, name: "Aris Thorne", role: "Systems Architect" },
  { img: team3, name: "Marcus Vane", role: "Infrastructure Lead" },
];

const MembersSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="text-center mb-16"
        >
          <h2 className="text-foreground text-xl md:text-2xl mb-1">Our Core</h2>
          <span className="font-display text-4xl md:text-5xl text-primary">Intelligence Unit</span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <motion.img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={spring}
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-xl text-card-foreground">{m.name}</h3>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">{m.role}</span>
                </div>
                <div className="flex gap-2">
                  {[
                    "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z",
                    "M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9z",
                  ].map((path, j) => (
                    <div
                      key={j}
                      className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="hsl(var(--primary))">
                        <path d={path} />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-12"
        >
          And many more talents Let's <a href="#" className="text-primary underline">Explore</a> our superior team
        </motion.p>
      </div>
    </section>
  );
};

export default MembersSection;
