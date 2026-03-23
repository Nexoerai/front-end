import { motion } from "framer-motion";
import Header from "@/components/Header";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Scale, FileCode, CheckCircle, Clock, Globe, ShieldAlert, Zap, Cpu, Mail, Phone, MapPin, AlertTriangle, ExternalLink, Info } from "lucide-react";
import { useEffect } from "react";

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505]">
      <Header />
      <main className="container mx-auto px-6 pt-32 pb-24 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header Section */}
          <div className="relative border-l-4 border-orange-600 pl-8 py-2">
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
              Terms_<span className="text-orange-600">&_Conditions</span>
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-3 h-3 text-orange-600" />
                LAST_UPDATED: MARCH 19, 2026
              </p>
              <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-3 h-3 text-orange-600" />
                SYSTEM_ACCESS: GRANTED_V9.2
              </p>
            </div>
          </div>

          {/* Intro Acknowledgment */}
          <section className="bg-white/[0.01] border border-white/5 p-8 md:p-12 rounded-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-10 transition-opacity">
               <FileCode className="w-24 h-24 text-white" />
            </div>
            <div className="relative z-10 space-y-6 text-white/60 font-medium leading-relaxed uppercase text-xs md:text-sm tracking-tight">
               <p>Please read these terms and conditions carefully before using Our Service.</p>
               <p>These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company. They set out the rights and obligations of all users regarding the use of the Service.</p>
               <p className="text-white font-black border-l-2 border-orange-600 pl-6 py-1">BY ACCESSING OR USING THE SERVICE YOU AGREE TO BE BOUND BY THESE TERMS. IF YOU DISAGREE WITH ANY PART THEN YOU MAY NOT ACCESS THE SERVICE.</p>
               <p>Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company. Please read Our Privacy Policy carefully before using Our Service.</p>
            </div>
          </section>

          {/* Definitions Hub */}
          <div className="space-y-10">
            <div className="flex items-center gap-4">
               <div className="w-12 h-0.5 bg-orange-600" />
               <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">01_Interpretation_&_Definitions</h2>
            </div>
            
            <div className="space-y-8 pl-4 border-l border-white/5">
                <div className="space-y-4">
                    <h3 className="text-white font-black uppercase text-sm tracking-widest underline decoration-orange-600/30 underline-offset-4">Interpretation</h3>
                    <p className="text-white/40 text-[11px] leading-relaxed uppercase">The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
                </div>

                <div className="space-y-4 pt-4">
                    <h3 className="text-white font-black uppercase text-sm tracking-widest underline decoration-orange-600/30 underline-offset-4">Definitions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { term: "Affiliate", def: "Ownership of 50% or more of the shares or equity interest." },
                            { term: "Company", def: "Nexoer AI, 425 Market St, San Francisco, CA 94105, United States." },
                            { term: "Device", def: "Any hardware unit (PC, Mobile, Tablet) used to access the Service." },
                            { term: "Service", def: "The Nexoer AI Digital Website and Neural Core." },
                            { term: "Website", def: "Nexoer AI, accessible from https://nexoerai.com/" },
                            { term: "You", def: "Individual or entity legally accessing the Nexoer AI network." },
                            { term: "Country", def: "California, United States." },
                            { term: "Terms", def: "These Terms and Conditions governing the Service usage." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/[0.01] border border-white/5 p-6 hover:border-orange-600 transition-colors">
                                <span className="font-mono text-[9px] text-orange-600 font-bold uppercase block mb-2 tracking-widest underline decoration-orange-600/20 underline-offset-4">{item.term}</span>
                                <p className="text-white/30 text-[10px] uppercase italic">{item.def}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </div>

          {/* Core Modules */}
          <div className="space-y-20">
            {/* Limitation of Liability */}
            <section className="space-y-8">
              <div className="flex flex-col gap-2">
                 <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_02</span>
                 <h2 className="text-3xl font-black text-white uppercase tracking-tight">Limitation_Of_Liability</h2>
              </div>
              <div className="bg-orange-600/5 border-l-4 border-orange-600 p-8">
                <p className="text-white/70 text-sm leading-relaxed uppercase tracking-tight font-black">
                  NOTWITHSTANDING ANY DAMAGES THAT YOU MIGHT INCUR, THE ENTIRE LIABILITY OF THE COMPANY SHALL BE LIMITED TO THE AMOUNT ACTUALLY PAID BY YOU THROUGH THE SERVICE OR 100 USD IF NO PURCHASE HAS OCCURRED.
                </p>
                <p className="mt-4 text-white/40 text-xs leading-relaxed uppercase">
                  To the maximum extent permitted by applicable law, in no event shall the Company be liable for special, incidental, indirect, or consequential damages whatsoever (including loss of profits or data).
                </p>
              </div>
            </section>

            {/* Disclaimer */}
            <section className="space-y-8">
              <div className="flex flex-col gap-2">
                 <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_03</span>
                 <h2 className="text-3xl font-black text-white uppercase tracking-tight">"AS_IS"_Disclaimer</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-medium uppercase text-[11px] leading-relaxed text-white/50">
                  <p>The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. The Company disclaims all warranties, whether express, implied, or statutory, including fitness for a particular purpose and title.</p>
                  <p>Neither the Company nor any provider makes any representation that the Service will meet your requirements, operate without interruption, or be error-free.</p>
              </div>
            </section>

            {/* Jurisdiction & Law */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <section className="space-y-6">
                  <div className="flex flex-col gap-2">
                     <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_04</span>
                     <h2 className="text-2xl font-black text-white uppercase tracking-tight">Governing_Law</h2>
                  </div>
                  <p className="text-white/50 text-[11px] leading-relaxed uppercase tracking-tight font-medium">
                    The laws of California, United States, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Your use of the Application may also be subject to local, state, or international laws.
                  </p>
               </section>

               <section className="space-y-6">
                  <div className="flex flex-col gap-2">
                     <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_05</span>
                     <h2 className="text-2xl font-black text-white uppercase tracking-tight">Disputes_Resolution</h2>
                  </div>
                  <p className="text-white/50 text-[11px] leading-relaxed uppercase tracking-tight font-medium">
                    If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.
                  </p>
               </section>
            </div>

            {/* Global Compliance */}
            <section className="space-y-8 pt-12 border-t border-white/5">
                <div className="flex flex-col gap-2">
                   <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_06</span>
                   <h2 className="text-3xl font-black text-white uppercase tracking-tight">Global_Compliance</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 uppercase font-medium text-[11px] text-white/40">
                    <div className="space-y-4">
                        <h4 className="text-white font-black text-xs uppercase tracking-widest">European_Union_Protocol</h4>
                        <p>If You are a European Union consumer, You will benefit from any mandatory provisions of the law of the country in which You are resident.</p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white font-black text-xs uppercase tracking-widest">US_Legal_Signature</h4>
                        <p>You represent and warrant that (i) You are not located in a country subject to US government embargo, and (ii) You are not listed on any US government list of prohibited parties.</p>
                    </div>
                </div>
            </section>

            {/* Final Provisions */}
            <section className="space-y-8 pt-12 border-t border-white/5">
                <div className="flex flex-col gap-2">
                   <h3 className="text-xl font-black text-white uppercase tracking-tight">Operational_Integrity</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-medium uppercase text-[10px] text-white/30">
                    <div className="space-y-2">
                        <span className="text-orange-600 font-black block">SEVERABILITY</span>
                        <p>If any provision is held unenforceable, the remainder remains in full effect.</p>
                    </div>
                    <div className="space-y-2">
                        <span className="text-orange-600 font-black block">TRANSLATION</span>
                        <p>In case of dispute, the original English text shall prevail over any translations.</p>
                    </div>
                    <div className="space-y-2">
                        <span className="text-orange-600 font-black block">MODIFICATIONS</span>
                        <p>We reserve the right to modify these terms. We will notify You of material changes 30 days prior.</p>
                    </div>
                </div>
            </section>

            {/* Footer Contact */}
            <section className="bg-orange-600/[0.03] border border-orange-600/10 p-10 md:p-16 rounded-[2rem] relative overflow-hidden">
               <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-orange-600/20" />
               <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-orange-600/20" />
               
               <div className="text-center space-y-8 relative z-10">
                  <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">Initialize_Legal_Contact</h2>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 pt-8">
                     <div className="flex flex-col items-center gap-3">
                        <Mail className="w-6 h-6 text-orange-600" />
                        <a href="mailto:info@nexoerai.com" className="text-white font-black text-sm hover:text-orange-600 transition-colors tracking-widest uppercase font-mono">INFO@NEXOERAI.COM</a>
                     </div>
                     <div className="flex flex-col items-center gap-3">
                        <Phone className="w-6 h-6 text-orange-600" />
                        <span className="text-white font-black text-sm tracking-widest uppercase font-mono">+1 415 598 7306</span>
                     </div>
                  </div>
               </div>
            </section>
          </div>

          <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/10 text-[9px] uppercase font-black tracking-[0.4em]">
              Nexoer AI Legal Council // Operational_Compliance_Office
            </p>
            <div className="flex items-center gap-4">
               <div className="w-2 h-2 bg-orange-600 rounded-full animate-ping" />
               <span className="font-mono text-[9px] text-orange-600 font-black uppercase tracking-[0.2em]">SERVICE_AGREEMENT_V9.2.0</span>
            </div>
          </footer>
        </motion.div>
      </main>
      <EnhancedFooter />
    </div>
  );
};

export default TermsOfService;
