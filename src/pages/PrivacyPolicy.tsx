import { motion } from "framer-motion";
import Header from "@/components/Header";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Shield, Lock, Eye, FileText, Globe, Info, Clock, Mail, Phone, MapPin, AlertTriangle, Trash2, Share2, Info as InfoIcon, ExternalLink } from "lucide-react";
import { useEffect } from "react";

const PrivacyPolicy = () => {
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
              Privacy_<span className="text-orange-600">Protocol</span>
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-3 h-3 text-orange-600" />
                LAST_UPDATED: MARCH 19, 2026
              </p>
              <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                <Globe className="w-3 h-3 text-orange-600" />
                STATUS: ENCRYPTED_STABLE
              </p>
            </div>
          </div>

          {/* Intro Section */}
          <section className="bg-white/[0.01] border border-white/5 p-8 md:p-12 rounded-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-10 transition-opacity">
               <Shield className="w-24 h-24 text-white" />
            </div>
            <div className="relative z-10 space-y-6 text-white/60 font-medium leading-relaxed uppercase text-xs md:text-sm tracking-tight">
               <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
               <p>We use Your Personal Data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>
            </div>
          </section>

          {/* 1. Interpretation and Definitions */}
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { term: "Account", def: "A unique account created for You to access our Service or parts of our Service." },
                            { term: "Affiliate", def: "An entity that controls, is controlled by, or is under common control with a party (50%+ ownership)." },
                            { term: "Company", def: "Nexoer AI, 425 Market St, San Francisco, CA 94105, United States." },
                            { term: "Cookies", def: "Small files placed on Your device containing details of Your browsing history." },
                            { term: "Country", def: "California, United States." },
                            { term: "Device", def: "Any hardware unit (PC, Mobile, Tablet) used to access the Service." },
                            { term: "Personal Data", def: "Any information that relates to an identified or identifiable individual." },
                            { term: "Service", def: "Refers to the Website." },
                            { term: "Service Provider", def: "Any natural or legal person who processes the data on behalf of the Company." },
                            { term: "Usage Data", def: "Data collected automatically, generated by the use of the Service or its infrastructure." },
                            { term: "Website", def: "Nexoer AI, accessible from https://nexoerai.com/." },
                            { term: "You", def: "The individual or entity accessing or using the Service." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/[0.01] border border-white/5 p-4 group hover:border-orange-600 transition-colors">
                                <span className="font-mono text-[9px] text-orange-600 font-bold uppercase block mb-1">{item.term}</span>
                                <p className="text-white/30 text-[10px] uppercase leading-relaxed">{item.def}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
          </div>

          {/* 2. Collecting and Using Data */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
               <div className="w-12 h-0.5 bg-orange-600" />
               <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">02_Data_Ingestion_Protocols</h2>
            </div>
            
            <div className="space-y-12 pl-4 border-l border-white/5">
                {/* Types of Data */}
                <section className="space-y-8">
                    <h3 className="text-xl font-black text-white uppercase tracking-widest">Types_of_Data_Collected</h3>
                    
                    <div className="grid grid-cols-1 gap-8">
                        <div className="bg-white/[0.02] p-8 border border-white/5">
                            <h4 className="text-orange-600 font-black uppercase text-xs mb-4">Personal_Data</h4>
                            <p className="text-white/50 text-xs leading-relaxed uppercase mb-4">While using Our Service, We may ask You to provide Us with certain personally identifiable information including, but not limited to:</p>
                            <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[9px] font-mono text-white/30 uppercase">
                                <li>• Email address</li>
                                <li>• Name signature</li>
                                <li>• Phone relay</li>
                                <li>• Geo-location</li>
                            </ul>
                        </div>

                        <div className="bg-white/[0.02] p-8 border border-white/5">
                            <h4 className="text-orange-600 font-black uppercase text-xs mb-4">Usage_Data</h4>
                            <p className="text-white/50 text-xs leading-relaxed uppercase">Usage Data is collected automatically when using the Service. It may include IP addresses, browser versioning, unique device identifiers, and secondary diagnostic telemetry across mobile and desktop units.</p>
                        </div>
                    </div>
                </section>

                {/* Tracking & Cookies */}
                <section className="space-y-8 pt-8">
                    <h3 className="text-xl font-black text-white uppercase tracking-widest">Tracking_Technologies_&_Cookies</h3>
                    <p className="text-white/40 text-xs leading-relaxed uppercase">We use Cookies and similar tracking technologies (beacons, tags, scripts) to track activity and improve analysis. The technologies We use may include Cookies/Browser Cookies and Web Beacons.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: "Necessary", type: "Session", desc: "Essential for mission access and authentication." },
                            { name: "Cookie_Notice", type: "Persistent", desc: "Identification of user consent status." },
                            { name: "Functionality", type: "Persistent", desc: "Memory of preferences and personal login nodes." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/[0.01] border border-white/5 p-6 border-b-2 border-b-orange-600/20">
                                <span className="text-[10px] font-black text-white uppercase block mb-1">{item.name}</span>
                                <span className="text-[8px] font-mono text-orange-600 uppercase block mb-3">Type: {item.type}</span>
                                <p className="text-[10px] text-white/30 uppercase leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
          </div>

          {/* 3. Use of Personal Data */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
               <div className="w-12 h-0.5 bg-orange-600" />
               <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">03_Utilization_Matrix</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pl-4 border-l border-white/5 font-medium uppercase text-[11px] leading-relaxed text-white/50">
                <div className="space-y-6">
                    <p>The Company may use Personal Data to provide and maintain our Service, manage Your Account, perform contracts, and contact You via email, telephone, or SMS.</p>
                    <p>We may also use information for news, special offers, and general information about goods and services similar to those you already have.</p>
                </div>
                <div className="space-y-6">
                    <p>We may share Your Personal Data with Service Providers, during business transfers (mergers/acquisitions), with Affiliates, with business partners, and other users with Your consent.</p>
                </div>
            </div>
          </div>

          {/* 4. Retention & Security */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <section className="space-y-8">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-0.5 bg-orange-600" />
                   <h2 className="text-2xl font-black text-white uppercase tracking-tight">04_Retention_Cycle</h2>
                </div>
                <div className="space-y-4">
                   {[
                        { label: "Accounts", time: "Duration + 24 Months" },
                        { label: "Support", time: "Up to 24 Months" },
                        { label: "Analytics", time: "Up to 24 Months" },
                        { label: "Server Logs", time: "Up to 24 Months" }
                   ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center bg-white/[0.02] p-4 border border-white/5">
                            <span className="text-[9px] font-black text-white uppercase tracking-widest">{item.label}</span>
                            <span className="text-[10px] font-mono text-orange-600">{item.time}</span>
                        </div>
                   ))}
                </div>
            </section>

            <section className="space-y-8">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-0.5 bg-orange-600" />
                   <h2 className="text-2xl font-black text-white uppercase tracking-tight">05_Security_Shield</h2>
                </div>
                <p className="text-white/40 text-[11px] uppercase leading-relaxed font-medium">
                  The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet is 100% secure. While We strive to use commercially reasonable means to protect Your data, absolute security is never guaranteed.
                </p>
                <div className="bg-orange-600/5 border border-orange-600/20 p-6 flex items-center gap-6">
                   <Shield className="w-8 h-8 text-orange-600" />
                   <div>
                      <span className="text-white font-black text-[10px] uppercase block">Encryption_V8</span>
                      <span className="text-white/30 text-[8px] uppercase block font-mono">Status: ACTIVE_STABLE</span>
                   </div>
                </div>
            </section>
          </div>

          {/* 5-8. Other Protocols */}
          <div className="space-y-16">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-medium uppercase text-[11px] leading-relaxed text-white/50">
                <div className="space-y-4 border-t border-white/5 pt-8">
                   <h3 className="text-white font-black text-sm mb-4">06_International_Transfer</h3>
                   <p>Your information may be processed outside Your jurisdiction. We ensure appropriate safeguards are functional for all cross-border relays.</p>
                </div>
                <div className="space-y-4 border-t border-white/5 pt-8">
                   <h3 className="text-white font-black text-sm mb-4">07_Deletion_Rights</h3>
                   <p>You have the right to delete or request assistance in deleting Personal Data collected about You via account settings or direct contact hub.</p>
                </div>
                <div className="space-y-4 border-t border-white/5 pt-8">
                   <h3 className="text-white font-black text-sm mb-4">08_Legal_Disclosures</h3>
                   <p>We may disclose data for business transactions, law enforcement requests (valid court orders), or to protect Company assets and public safety.</p>
                </div>
                <div className="space-y-4 border-t border-white/5 pt-8">
                   <h3 className="text-white font-black text-sm mb-4">09_Children_Privacy</h3>
                   <p>Our service does not address anyone under 16. If We detect unauthorized data from minors, steps are taken immediately for system-wide removal.</p>
                </div>
             </div>
          </div>

          {/* Contact Protocols */}
          <section className="bg-orange-600/[0.03] border border-orange-600/10 p-10 md:p-16 rounded-[2rem] relative overflow-hidden">
             <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-orange-600/20" />
             <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-orange-600/20" />
             
             <div className="text-center space-y-8 relative z-10">
                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">Initialize_Contact</h2>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 pt-8">
                   <div className="flex flex-col items-center gap-3">
                      <Mail className="w-6 h-6 text-orange-600" />
                      <a href="mailto:info@nexoerai.com" className="text-white font-black text-sm hover:text-orange-600 transition-colors tracking-widest uppercase font-mono">INFO@NEXOERAI.COM</a>
                   </div>
                   <div className="flex flex-col items-center gap-3">
                      <Phone className="w-6 h-6 text-orange-600" />
                      <span className="text-white font-black text-sm tracking-widest uppercase font-mono">+1 415 598 7306</span>
                   </div>
                   <div className="flex flex-col items-center gap-3 text-center">
                      <MapPin className="w-6 h-6 text-orange-600" />
                      <span className="text-white font-black text-sm tracking-widest uppercase font-mono">425 MARKET ST, SAN FRANCISCO, CA</span>
                   </div>
                </div>
             </div>
          </section>

          <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/10 text-[9px] uppercase font-black tracking-[0.4em]">
              Nexoer AI Operational Security Command // Privacy_Division
            </p>
            <div className="flex items-center gap-4">
               <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
               <span className="font-mono text-[9px] text-green-600 font-black uppercase tracking-[0.2em]">ENCRYPTED_FEED_STABLE</span>
            </div>
          </footer>
        </motion.div>
      </main>
      <EnhancedFooter />
    </div>
  );
};

export default PrivacyPolicy;
