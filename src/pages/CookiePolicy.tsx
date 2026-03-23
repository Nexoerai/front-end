import { motion } from "framer-motion";
import Header from "@/components/Header";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Cookie, Settings, BarChart, Info, Clock, Globe, ShieldCheck, Cpu, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { useEffect } from "react";

const CookiePolicy = () => {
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
              Cookies_<span className="text-orange-600">Policy</span>
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-3 h-3 text-orange-600" />
                LAST_UPDATED: MARCH 19, 2026
              </p>
              <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-3 h-3 text-orange-600" />
                STATUS: SYNC_READY_V4.2
              </p>
            </div>
          </div>

          {/* Intro Section */}
          <section className="bg-white/[0.01] border border-white/5 p-8 md:p-12 rounded-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-10 transition-opacity">
               <Cookie className="w-24 h-24 text-white" />
            </div>
            <div className="relative z-10 space-y-6 text-white/60 font-medium leading-relaxed uppercase text-xs md:text-sm tracking-tight">
               <p>This Cookies Policy explains what Cookies are and how We use them. You should read this policy so You can understand what type of cookies We use, or the information We collect using Cookies and how that information is used.</p>
               <p>Cookies do not typically contain any information that personally identifies a user, but personal information that We store about You may be linked to the information stored in and obtained from Cookies.</p>
               <p className="text-white/40 italic">We do not store sensitive personal information, such as mailing addresses or account passwords, in the Cookies We use.</p>
            </div>
          </section>

          {/* Definitions */}
          <div className="space-y-8">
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { term: "Company", def: "Refers to Nexoer AI, 425 Market St, San Francisco, CA 94105, United States." },
                            { term: "Cookies", def: "Small files placed on Your device containing details of Your browsing history." },
                            { term: "Website", def: "Refers to Nexoer AI, accessible from https://nexoerai.com/." },
                            { term: "You", def: "The individual accessing or using the Website on behalf of themselves or an entity." }
                        ].map((item, i) => (
                            <div key={i} className="border-l border-white/10 pl-6 py-2 hover:border-orange-600 transition-colors bg-white/[0.01]">
                                <span className="font-mono text-[10px] text-orange-600 font-bold uppercase block mb-1 tracking-widest">{item.term}</span>
                                <p className="text-white/40 text-[11px] font-medium leading-relaxed uppercase">{item.def}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </div>

          {/* Cookie Deployment */}
          <section className="space-y-12">
             <div className="flex flex-col gap-2">
                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_02</span>
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">Deployment_Protocols</h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white/[0.02] border border-white/5 p-8 space-y-4">
                   <h3 className="text-white font-black uppercase text-sm flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-600" />
                      Necessary_Nodes
                   </h3>
                   <div className="text-white/40 text-[11px] leading-relaxed uppercase tracking-tight">
                      <span className="text-orange-600 font-mono block mb-2">Type: Session Cookies | Administered by: Us</span>
                      <p>These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts.</p>
                   </div>
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-8 space-y-4">
                   <h3 className="text-white font-black uppercase text-sm flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-600" />
                      Functional_Nodes
                   </h3>
                   <div className="text-white/40 text-[11px] leading-relaxed uppercase tracking-tight">
                      <span className="text-orange-600 font-mono block mb-2">Type: Persistent Cookies | Administered by: Us</span>
                      <p>These Cookies allow Us to remember choices You make when You use the Website, such as remembering your login details or language preference.</p>
                   </div>
                </div>
             </div>
          </section>

          {/* Browser Control */}
          <section className="space-y-8">
             <div className="flex flex-col gap-2">
                <span className="font-mono text-[9px] text-orange-600 font-black tracking-[0.4em] uppercase">MODULE_03</span>
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">System_Control_Manual</h2>
             </div>
             
             <p className="text-white/50 text-xs md:text-sm uppercase font-medium leading-relaxed max-w-3xl">
              If You prefer to avoid the use of Cookies on the Website, first You must disable the use of Cookies in your browser and then delete the Cookies saved in your browser associated with the Website.
             </p>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {[
                  { name: "Chrome", url: "https://support.google.com/accounts/answer/32050" },
                  { name: "Edge", url: "https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" },
                  { name: "Firefox", url: "https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored" },
                  { name: "Safari", url: "https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" }
                ].map((browser) => (
                  <a 
                    key={browser.name}
                    href={browser.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/[0.01] border border-white/5 p-4 rounded-sm flex flex-col items-center gap-3 hover:bg-orange-600 group transition-all"
                  >
                     <ExternalLink className="w-4 h-4 text-orange-600 group-hover:text-white" />
                     <span className="text-white font-black uppercase text-[10px] tracking-widest">{browser.name}</span>
                  </a>
                ))}
             </div>
          </section>

          {/* Secure Contact */}
          <section className="bg-orange-600/[0.03] border border-orange-600/10 p-10 md:p-16 rounded-[2rem] relative overflow-hidden">
             <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-orange-600/20" />
             <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-orange-600/20" />
             
             <div className="text-center space-y-8 relative z-10">
                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">Node_Support_Access</h2>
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

          <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/10 text-[9px] uppercase font-black tracking-[0.4em]">
              Nexoer AI Data Management Hub // Cookie_Division
            </p>
            <div className="flex items-center gap-4">
               <div className="w-2 h-2 bg-orange-600 rounded-full animate-pulse" />
               <span className="font-mono text-[9px] text-orange-600 font-black uppercase tracking-[0.2em]">COOKIE_SYNC_V4.2.0</span>
            </div>
          </footer>
        </motion.div>
      </main>
      <EnhancedFooter />
    </div>
  );
};

export default CookiePolicy;
