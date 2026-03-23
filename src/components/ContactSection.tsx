import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, Twitter, Linkedin, Facebook, Youtube, Home, CheckCircle2 } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';
import ReCAPTCHA from "react-google-recaptcha";
import { useState } from "react";

const ContactSection = () => {
  const [state, handleSubmit] = useForm("xyknogqp");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Advanced Surveillance Map Background */}
      <div className="absolute inset-0 z-0 opacity-75 group/map transition-opacity duration-1000">
        <div className="absolute inset-0 grayscale contrast-150 brightness-110 overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086390703875!2d-122.3999128!3d37.7919424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858066d8cc801b%3A0xe5a3c988a2f605a!2s425%20Market%20St%2C%20San%20Francisco%2C%20CA%2094105%2C%20USA!5e0!3m2!1sen!2sus!4v1710590000000!5m2!1sen!2sus" 
            width="100%" 
            height="110%" 
            style={{ border: 0, marginTop: '-5%' }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="filter invert-[95%] hue-rotate-[190deg] saturate-[0.1] scale-105 pointer-events-none"
          />
        </div>

        {/* Tactical Scanning Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] z-10" />

        {/* Neural Node Pings */}
        <div className="absolute top-[35%] left-[81%] w-3 h-3 bg-orange-600 rounded-full animate-ping opacity-60 z-30" />
        <div className="absolute top-[35%] left-[81%] w-1.5 h-1.5 bg-orange-600 rounded-full z-30 shadow-[0_0_15px_rgba(234,88,12,1)]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:items-end">
          
          {/* Left Card: Tactical Submission Hub */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-[#0a0a09]/98 backdrop-blur-xl p-8 md:p-14 rounded-[2rem] shadow-2xl border border-white/5 relative group min-h-[600px] flex flex-col"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 rounded-full blur-3xl -translate-y-16 translate-x-16" />
            
            <h2 className="text-4xl md:text-6xl font-black text-orange-600 uppercase tracking-tighter mb-8 md:mb-12 leading-none">
              CONTACT
            </h2>

            <AnimatePresence mode="wait">
              {state.succeeded ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-grow flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-orange-600/10 border border-orange-600/20 rounded-full flex items-center justify-center text-orange-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">Signal_Received</h3>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest leading-relaxed">
                      Your transmission has been successfully decrypted and routed to the intelligence unit. Expect a relay soon.
                    </p>
                  </div>
                  <button 
                    onClick={() => window.location.reload()}
                    className="text-[9px] font-black text-orange-600 uppercase tracking-widest hover:text-white transition-colors"
                  >
                    SEND_ANOTHER_TRANSMISSION
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 flex-grow"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="full-name" className="text-[9px] font-black text-white/30 uppercase tracking-widest pl-1">USER_NAME</label>
                      <input 
                        id="full-name"
                        name="name"
                        type="text" 
                        required
                        placeholder="ENTER_NAME"
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3.5 text-xs font-mono text-white placeholder:text-white/5 focus:outline-none focus:border-orange-600 focus:bg-orange-600/5 transition-all"
                      />
                      <ValidationError prefix="Name" field="name" errors={state.errors} className="text-[8px] text-orange-600 font-bold mt-1 uppercase" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[9px] font-black text-white/30 uppercase tracking-widest pl-1">USER_EMAIL</label>
                      <input 
                        id="email"
                        name="email"
                        type="email" 
                        required
                        placeholder="ADDR_ENTRY"
                        className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3.5 text-xs font-mono text-white placeholder:text-white/5 focus:outline-none focus:border-orange-600 focus:bg-orange-600/5 transition-all"
                      />
                      <ValidationError prefix="Email" field="email" errors={state.errors} className="text-[8px] text-orange-600 font-bold mt-1 uppercase" />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-[9px] font-black text-white/30 uppercase tracking-widest pl-1">PROTOCOL_SUBJECT</label>
                    <input 
                      id="subject"
                      name="subject"
                      type="text" 
                      required
                      placeholder="IDENTIFY_SUBJECT"
                      className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3.5 text-xs font-mono text-white placeholder:text-white/5 focus:outline-none focus:border-orange-600 focus:bg-orange-600/5 transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[9px] font-black text-white/30 uppercase tracking-widest pl-1">DATA_MESSAGE</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="WRITE_MESSAGE_STRING"
                      className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3.5 text-xs font-mono text-white placeholder:text-white/5 focus:outline-none focus:border-orange-600 focus:bg-orange-600/5 transition-all resize-none"
                    />
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-[8px] text-orange-600 font-bold mt-1 uppercase" />
                  </div>

                  <div className="space-y-4 pt-2">
                    <ReCAPTCHA
                      sitekey="6Lc_kI8sAAAAADADSiUxl_ME_pB2x1EF2rbf_Q8H"
                      onChange={setCaptchaToken}
                      theme="dark"
                    />
                    <input type="hidden" name="g-recaptcha-response" value={captchaToken || ""} />
                  </div>

                  <div className="flex justify-end pt-4">
                    <button 
                      type="submit" 
                      disabled={state.submitting || !captchaToken}
                      className="bg-orange-600 hover:bg-white text-white hover:text-orange-600 px-12 py-4 rounded-xl font-black uppercase text-[10px] tracking-[0.3em] transition-all group/btn shadow-[0_10px_30px_rgba(234,88,12,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {state.submitting ? "SENDING..." : "SUBMIT_SIGNAL"}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Card: Intelligence Feedback Hub */}
          <div className="lg:col-span-7 flex flex-col justify-end items-end relative">
            
            {/* Social Bridge */}
            <div className="flex items-center gap-1 bg-[#0a0a09] p-1 md:p-2 rounded-t-xl border-t border-x border-white/10 shadow-lg mb-[-1px] mr-4 md:mr-8">
              {[
                { icon: <Twitter className="w-4 h-4" />, url: "https://x.com/Nexoerai" },
                { icon: <Linkedin className="w-4 h-4" />, url: "#" },
                { icon: <Facebook className="w-4 h-4" />, url: "https://www.facebook.com/Nexoerai/" },
                { icon: <Youtube className="w-4 h-4" />, url: "https://www.youtube.com/@Nexoerai" },
              ].map((item, i) => (
                <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center text-white/30 hover:text-orange-600 transition-colors rounded-lg hover:bg-white/5">
                  {item.icon}
                </a>
              ))}
              <div className="w-px h-5 bg-white/10 mx-1" />
              <a href="/" className="flex items-center gap-1.5 px-3 h-9 text-white/30 hover:text-orange-600 transition-colors text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-white/5">
                <Home className="w-3 h-3" /> Home
              </a>
            </div>

            {/* Main Info Card - Reverted to Theme Dark */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0a0a09]/95 backdrop-blur-3xl p-8 md:p-14 rounded-[2rem] rounded-tr-none shadow-2xl border border-white/10 w-full max-w-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-orange-600/[0.015] pointer-events-none" />
              
              <div className="space-y-10 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em] block">HEADQUARTERS // SF_UNIT</span>
                  </div>
                  <p className="text-lg md:text-3xl font-black text-white leading-tight uppercase tracking-tighter">
                    425 Market St, San Francisco,<br className="hidden md:block" />
                    CA 94105, United States
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-4 border-t border-white/5">
                  <div className="space-y-2 md:space-y-3">
                    <span className="text-[9px] font-black text-white/20 uppercase tracking-widest block font-mono">COMMS_RELAY</span>
                    <p className="text-base md:text-lg font-black text-white tracking-widest">+1 (415) 598-7306</p>
                  </div>
                  <div className="space-y-2 md:space-y-3">
                    <span className="text-[9px] font-black text-white/20 uppercase tracking-widest block font-mono">SUPPORT_CHANNEL</span>
                    <p className="text-base md:text-lg font-black text-orange-600 tracking-widest uppercase">INFO@NEXOERAI.COM</p>
                  </div>
                </div>

                <div className="pt-6">
                  <span className="font-mono text-[8px] text-white/10 font-black tracking-[0.5em] uppercase">SYSTEM_LOCATION_VERIFIED_PROTOCOL_ID:0x8F</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
