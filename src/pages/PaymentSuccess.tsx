import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-6 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-[120px]" />
      </div>

      {/* Scanline overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.015)_50%)] bg-[size:100%_4px] pointer-events-none opacity-30" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-lg w-full bg-[#0d0d0c] border border-white/[0.06] rounded-[2.5rem] p-10 md:p-14 text-center shadow-2xl"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200, bounce: 0.5 }}
          className="w-24 h-24 mx-auto mb-8 rounded-full bg-orange-600/10 border border-orange-600/20 flex items-center justify-center"
        >
          <CheckCircle className="w-12 h-12 text-orange-600" />
        </motion.div>

        {/* Status Tag */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          <span className="font-mono text-[9px] text-green-400 font-black tracking-[0.4em] uppercase">Payment_Confirmed</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none mb-4">
          Welcome to<br /><span className="text-orange-600">NexoerAI</span>
        </h1>

        {/* Message */}
        <p className="text-white/40 text-sm font-medium leading-relaxed mb-2 max-w-xs mx-auto">
          Your subscription has been activated successfully. Our onboarding team will be in touch shortly.
        </p>

        {/* Protocol ID */}
        <p className="font-mono text-[8px] text-white/10 uppercase tracking-[0.3em] mb-10">
          NEXOERAI_INSIGHTCORE_2.0 // CLUSTER_ACTIVE
        </p>

        {/* Divider */}
        <div className="h-px w-full bg-white/[0.04] mb-10" />

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="w-full py-5 rounded-2xl bg-orange-600 text-white font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-white hover:text-orange-600 transition-all shadow-lg shadow-orange-600/20"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/#contact"
            className="w-full py-4 rounded-2xl bg-white/[0.03] border border-white/10 text-white/50 font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:text-white hover:border-white/20 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Contact Support
          </Link>
        </div>

        {/* Secured by Stripe */}
        <p className="mt-8 font-mono text-[7px] text-white/10 uppercase tracking-[0.4em]">
          SECURED_BY_STRIPE // ENCRYPTED_PROTOCOL
        </p>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
