const text = "LET'S WORK TOGETHER — LET'S WORK TOGETHER — LET'S WORK TOGETHER — ";

const MarqueeSection = () => {
  return (
    <section className="py-12 border-t border-b border-border overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex">
        <span className="font-display text-5xl md:text-7xl text-foreground/10 mx-4">{text}</span>
        <span className="font-display text-5xl md:text-7xl text-foreground/10 mx-4">{text}</span>
      </div>
    </section>
  );
};

export default MarqueeSection;
