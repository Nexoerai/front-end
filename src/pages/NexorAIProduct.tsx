import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";
import Header from "@/components/Header";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Database, Zap, Cpu, Wifi, Server, Shield, BarChart3, TrendingUp, Code, Rocket, ArrowRight, ChevronDown, Circle } from "lucide-react";

const NexorAIProduct = () => {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const sdkStack = [
    {
      category: "Core AI Brain & Training",
      title: "NVIDIA NeMo Framework",
      subtitle: "Foundation Model Training Engine",
      description: "Enterprise-grade framework for building, training, and customizing advanced foundation models including LLMs and multi-modal models. Powers distributed training across H100 GPU clusters.",
      icon: <Cpu className="w-8 h-8" />,
      features: [
        "H100 Compute Ops - Massive parallel model training",
        "Neural Analytics Engine - Custom deep learning models",
        "Distributed Weight Refinement - GPU cluster parallelization",
        "Proprietary Model Development - Decode latent patterns"
      ],
      color: "from-orange-600/40 to-orange-600/10",
      accent: "text-orange-600"
    },
    {
      category: "Data Processing Pipeline",
      title: "NVIDIA RAPIDS",
      subtitle: "GPU-Accelerated Data Science Suite",
      description: "Suite of GPU-accelerated libraries for data science and ETL operations. Essential first step for preparing massive enterprise datasets before model training.",
      icon: <Database className="w-8 h-8" />,
      features: [
        "GPU-Accelerated ETL - Sub-millisecond data processing",
        "cuDF Integration - High-speed data ingestion",
        "Autonomous ETL - Enterprise stream normalization",
        "Enterprise Data Preparation - Ready for NeMo training"
      ],
      color: "from-blue-600/40 to-blue-600/10",
      accent: "text-blue-600"
    },
    {
      category: "Cloud Real-Time Engine",
      title: "NVIDIA Morpheus",
      subtitle: "Real-Time AI Pipeline Framework",
      description: "High-performance, real-time AI application framework for building production pipelines. Acts as the central nervous system for cloud operations with unified intelligence aggregation.",
      icon: <Zap className="w-8 h-8" />,
      features: [
        "High-Velocity Stream Ingestion - Real-time anomaly detection",
        "Complex AI Models - Signal processing at scale",
        "Unified Intelligence Hub - Central monitoring dashboard",
        "Fleet-Wide Operations - Enterprise-wide visibility"
      ],
      color: "from-purple-600/40 to-purple-600/10",
      accent: "text-purple-600"
    },
    {
      category: "Edge Real-Time Inference",
      title: "NVIDIA Metropolis & DeepStream",
      subtitle: "Lightweight Edge AI Framework",
      description: "High-performance AI inference framework for edge devices. Achieves sub-millisecond latency by running optimized models directly on NVIDIA Jetson hardware.",
      icon: <Wifi className="w-8 h-8" />,
      features: [
        "Sub-millisecond Latency - Local edge processing",
        "DeepStream SDK - Lightweight inference pipelines",
        "Jetson Edge Devices - Processing at network edge",
        "SIGNAL_SYNC_V4 - Real-time distributed intelligence"
      ],
      color: "from-green-600/40 to-green-600/10",
      accent: "text-green-600"
    },
    {
      category: "Deployment & Optimization",
      title: "NVIDIA TensorRT",
      subtitle: "Deep Learning Inference Optimizer",
      description: "High-performance DL inference optimizer that transforms large trained models into small, fast deployments. Generates custom CUDA kernels for optimal edge performance.",
      icon: <Code className="w-8 h-8" />,
      features: [
        "Transformer Optimization - Model size & speed reduction",
        "Custom CUDA Kernels - Hardware-specific optimization",
        "Sub-millisecond Inference - Edge deployment ready",
        "H100 to Jetson Ready - Cross-platform support"
      ],
      color: "from-red-600/40 to-red-600/10",
      accent: "text-red-600"
    },
    {
      category: "Production Deployment",
      title: "NVIDIA Triton Inference Server",
      subtitle: "Unified AI Model Server",
      description: "Industrial-grade server for deploying AI models at scale. Manages model versioning, handles dynamic batching, and maximizes GPU utilization across deployments.",
      icon: <Server className="w-8 h-8" />,
      features: [
        "Morpheus Pipeline Hosting - Cloud-scale operations",
        "Model Versioning - Git-like workflow management",
        "Dynamic Batching - GPU utilization optimization",
        "Multi-Model Support - Unified deployment backbone"
      ],
      color: "from-teal-600/40 to-teal-600/10",
      accent: "text-teal-600"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-orange-600/30" ref={containerRef}>
      {/* Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="w-16 h-16 border-t-2 border-orange-600 rounded-full mb-8"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-sm text-orange-600 font-black tracking-[0.8em] uppercase animate-pulse"
            >
              INITIALIZING_NEXORAI
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-48 pb-24 overflow-hidden">
        {/* Background Effects */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600 rounded-full blur-[200px]" />
        </motion.div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-[1px] w-8 bg-white/40" />
            <span className="font-sans text-[11px] text-white/50 uppercase tracking-[0.5em] font-medium">NEXORAI_ENTERPRISE_PRODUCT</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-sans text-5xl sm:text-7xl xl:text-8xl font-black text-white leading-[1.1] tracking-tighter mb-8 max-w-6xl uppercase"
          >
            NexorAI<br />
            <span className="text-orange-600">Enterprise Platform</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/40 text-base md:text-lg max-w-2xl mb-12 leading-relaxed font-medium"
          >
            The complete NVIDIA AI enterprise stack integrated into a single unified platform. From GPU-accelerated ETL through real-time edge inference, powered by the world's most advanced AI infrastructure.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-16"
          >
            <motion.a
              href="/dashboard"
              whileHover={{ scale: 1.05 }}
              className="w-full sm:w-auto bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-xs transition-all shadow-2xl shadow-orange-600/30 uppercase tracking-widest flex items-center justify-center"
            >
              Explore NexorAI
            </motion.a>
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.05 }}
              className="w-full sm:w-auto border border-white/10 text-white px-10 py-4 rounded-full font-bold text-xs hover:bg-white/5 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
            >
              Request Demo <ArrowRight className="w-4 h-4 opacity-50" />
            </motion.a>
          </motion.div>

          {/* Key Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10"
          >
            {[
              { label: "NVIDIA SDKS", value: "6+", desc: "Integrated frameworks" },
              { label: "LATENCY", value: "0.42ms", desc: "Sub-millisecond edge ops" },
              { label: "H100 CLUSTERS", value: "Unlimited", desc: "Scalable training" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="text-center md:text-left"
              >
                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.5em] uppercase block mb-2">{stat.label}</span>
                <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
                <p className="text-white/40 text-sm">{stat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section id="technology" className="py-24 relative overflow-hidden bg-[#0a0a0a] border-t border-white/5">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600/5 blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-orange-600" />
              <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.5em] uppercase">COMPLETE_ARCHITECTURE</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-8">
              Six <span className="text-orange-600">NVIDIA SDKs</span> <br />
              One <span className="text-orange-600">Platform</span>
            </h2>
            <p className="text-white/40 text-base max-w-3xl">
              NexorAI integrates the complete NVIDIA enterprise AI stack, enabling GPU-accelerated data processing, distributed model training, real-time cloud analytics, and ultra-low-latency edge inference—all in a single unified platform.
            </p>
          </motion.div>

          {/* SDK Stack Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            {sdkStack.map((sdk, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group relative bg-gradient-to-br ${sdk.color} border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-all overflow-hidden`}
              >
                {/* Card Background Glow */}
                <div className="absolute -inset-1 bg-gradient-to-br opacity-0 group-hover:opacity-50 blur-xl pointer-events-none group-hover:opacity-20 transition-opacity" />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="inline-block font-mono text-[8px] text-white/40 font-black tracking-[0.3em] uppercase mb-3 px-3 py-1.5 bg-white/5 rounded-full border border-white/5">
                        {sdk.category}
                      </span>
                      <h3 className={`text-3xl font-black uppercase tracking-tighter mb-2 mt-4 ${sdk.accent}`}>
                        {sdk.title}
                      </h3>
                      <p className="text-white/40 text-sm font-medium">{sdk.subtitle}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center ${sdk.accent}`}>
                      {sdk.icon}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-white/50 text-sm mb-6 leading-relaxed">{sdk.description}</p>

                  {/* Features */}
                  <div className="space-y-3">
                    {sdk.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Circle className="w-1.5 h-1.5 mt-1.5 text-orange-600 shrink-0" />
                        <span className="text-white/60 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Full Pipeline Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-12"
          >
            <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-8">Complete Data Pipeline</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                {
                  icon: <Database className="w-6 h-6" />,
                  title: "RAPIDS ETL",
                  desc: "GPU-accelerated data preparation from enterprise sources"
                },
                {
                  icon: <Cpu className="w-6 h-6" />,
                  title: "NeMo Training",
                  desc: "Distributed model training on H100 GPU clusters"
                },
                {
                  icon: <Server className="w-6 h-6" />,
                  title: "Triton Deployment",
                  desc: "Unified model serving and orchestration"
                }
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="bg-white/[0.03] border border-white/5 rounded-xl p-6">
                    <div className="text-orange-600 mb-3">{item.icon}</div>
                    <h4 className="font-black text-white uppercase text-sm tracking-wider mb-2">{item.title}</h4>
                    <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                  {i < 2 && (
                    <div className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                      <div className="w-4 h-[2px] bg-orange-600/30" />
                      <ChevronDown className="w-5 h-5 text-orange-600/30 rotate-90" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-orange-600/10 to-transparent border border-orange-600/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-5 h-5 text-orange-600" />
                <span className="font-black text-orange-600 text-sm uppercase tracking-wide">Real-Time Operations</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-white/80 text-sm font-medium mb-2">Cloud: Morpheus Pipelines</p>
                  <p className="text-white/40 text-xs">Fleet-wide monitoring, anomaly detection, unified intelligence hub</p>
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium mb-2">Edge: DeepStream Inference</p>
                  <p className="text-white/40 text-xs">Sub-millisecond inference on Jetson, real-time signal processing</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-24 relative overflow-hidden bg-[#050505]">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-orange-600" />
              <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.5em] uppercase">Platform Capabilities</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
              Enterprise-Grade <br />
              <span className="text-orange-600">Performance</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "High-Performance Training",
                desc: "H100 cluster parallelization with NeMo for massive model refinement at scale"
              },
              {
                icon: <Wifi className="w-6 h-6" />,
                title: "Sub-Millisecond Inference",
                desc: "Real-time edge processing via DeepStream on NVIDIA Jetson devices"
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Enterprise Security",
                desc: "End-to-end encryption, audit-ready logging, and compliance-focused architecture"
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Unified Intelligence Hub",
                desc: "Morpheus-powered real-time analytics for fleet-wide monitoring and insights"
              },
              {
                icon: <Code className="w-6 h-6" />,
                title: "Model Optimization",
                desc: "TensorRT transforms large models into optimized edge-ready deployments"
              },
              {
                icon: <Rocket className="w-6 h-6" />,
                title: "Auto-Scaling Deployment",
                desc: "Triton Inference Server handles dynamic batching and multi-model orchestration"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white/[0.02] border border-white/5 p-8 rounded-2xl hover:border-orange-600/30 transition-all"
              >
                <div className="text-orange-600 mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3">{feature.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-orange-600/10 to-black border-t border-white/5">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">
              Ready to Deploy <span className="text-orange-600">NexorAI</span>?
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mb-10">
              Get started with the complete NVIDIA enterprise AI stack today. Deploy GPU-accelerated intelligence across your entire infrastructure.
            </p>
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.05 }}
              className="inline-block bg-orange-600 text-white px-12 py-5 rounded-full font-bold text-base transition-all shadow-2xl shadow-orange-600/40 uppercase tracking-widest hover:shadow-orange-600/60"
            >
              Schedule Enterprise Demo
            </motion.a>
          </motion.div>
        </div>
      </section>

      <EnhancedFooter />
    </div>
  );
};

export default NexorAIProduct;
