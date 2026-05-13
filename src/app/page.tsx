"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, ShieldCheck, TrendingUp, Users, Wallet, 
  Plus, Award, HeartHandshake, Zap, Landmark, ChevronRight,
  Sparkles, HandCoins, MapPin, Phone, Send
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import NoticeBoard from "@/components/NoticeBoard";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Active Members", value: "2,500+", icon: <Users size={24} /> },
  { label: "Total Savings", value: "₹ 5Cr+", icon: <Wallet size={24} /> },
  { label: "Loans Disbursed", value: "₹ 3Cr+", icon: <Zap size={24} /> },
  { label: "Years of Trust", value: "2025-26", icon: <Award size={24} /> },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-screen flex items-center pt-24 md:pt-32 pb-8 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Financial Cooperative Hero"
            fill
            sizes="100vw"
            className="object-cover brightness-[0.4] scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-transparent to-primary/80"></div>
        </div>
        
        <div className="container relative z-10 text-center lg:text-left flex flex-col items-center lg:items-start">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl mb-6">
              <ShieldCheck className="text-secondary w-4 h-4" />
              <span className="text-[10px] font-bold text-white tracking-[0.2em] uppercase">Govt. Registered Society</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[1.1] mb-6 tracking-tighter">
              Trust is Our <br />
              <span className="text-gradient-gold">Greatest Asset.</span>
            </h1>
            
            <p className="text-base md:text-xl text-platinum/80 leading-relaxed max-w-2xl mb-8 font-medium mx-auto lg:mx-0">
              Empowering Nalbari with secure savings and ethical credit solutions since 2025.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link href="/membership" className="btn-premium gold-gradient text-white shadow-2xl shadow-secondary/30 text-sm md:text-base">
                Join the Society
              </Link>
              <Link href="/about" className="btn-premium bg-white/10 border border-white/30 text-white backdrop-blur-xl hover:bg-white/20 text-sm md:text-base">
                Our Mission
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="container relative z-30 mt-6 md:mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              className="dark-glass p-4 md:p-6 rounded-2xl md:rounded-[2.5rem] text-center space-y-2 border-white/10"
            >
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-xl bg-white/5 flex items-center justify-center text-secondary mx-auto">
                {stat.icon}
              </div>
              <div>
                <div className="text-xl md:text-4xl font-bold text-white mb-0.5 tracking-tighter">{stat.value}</div>
                <div className="text-[8px] md:text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Services Section */}
      <section className="relative w-full py-8 md:py-20 overflow-hidden bg-gray-50/50 mt-6 md:mt-10">
        <div className="container mx-auto px-4 md:px-6 mb-8 md:mb-12 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-4 md:space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em]">
              <Sparkles className="w-3 h-3 text-secondary" />
              Comprehensive Solutions
            </div>
            <h2 className="text-3xl md:text-7xl font-bold leading-tight tracking-tighter text-primary">
              Financial <span className="text-gradient-gold">Mastery.</span>
            </h2>
            <p className="text-gray-500 text-base md:text-xl font-medium leading-relaxed">
              A sophisticated ecosystem of products designed to accelerate your prosperity.
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="w-full px-4 md:px-8 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-[1600px] mx-auto">
            {[
              { 
                title: "Secure Savings", 
                icon: <Landmark className="w-8 h-8 md:w-12 md:h-12" />, 
                desc: "High-yield RD and FD schemes with quarterly compounding and absolute security for your capital.", 
                color: "bg-primary text-white",
                link: "/services#savings"
              },
              { 
                title: "Affordable Credit", 
                icon: <HandCoins className="w-8 h-8 md:w-12 md:h-12" />, 
                desc: "Low-interest personal and business loans with minimal documentation and ultra-fast approval cycles.", 
                color: "bg-white text-primary shadow-xl border border-gray-100",
                link: "/services#credit"
              },
              { 
                title: "Daily Deposits", 
                icon: <Wallet className="w-8 h-8 md:w-12 md:h-12" />, 
                desc: "Innovative doorstep collection for small traders and earners to save small amounts without the commute.", 
                color: "bg-white text-primary shadow-xl border border-gray-100",
                link: "/services#daily"
              }
            ].map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={cn(
                  "p-6 md:p-10 rounded-2xl md:rounded-[3rem] flex flex-col gap-4 md:gap-8 relative overflow-hidden", 
                  s.color
                )}
              >
                <div className={cn(
                  "w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center",
                  i === 0 ? "bg-white/10 text-secondary" : "bg-primary/5 text-primary"
                )}>
                  {s.icon}
                </div>
                
                <div className="space-y-2 md:space-y-4">
                  <h3 className="text-xl md:text-3xl font-bold leading-tight">{s.title}</h3>
                  <p className="text-sm md:text-base opacity-70 leading-relaxed font-medium">{s.desc}</p>
                </div>

                <Link href={s.link} className="mt-auto pt-4 md:pt-6 border-t border-current/20 flex justify-between items-center opacity-60 hover:opacity-100 transition-opacity">
                  <span className="font-black text-[10px] uppercase tracking-[0.2em]">Explore Detail</span>
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-current/30 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 md:mt-10 flex justify-center px-4">
          <Link href="/services" className="btn-premium bg-primary text-white flex items-center gap-3 text-sm md:text-base shadow-xl shadow-primary/20">
            See Full Ecosystem <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="relative w-full py-12 md:py-20 overflow-hidden blue-gradient">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] -ml-24 -mb-24 pointer-events-none"></div>

        <div className="container relative z-10 text-center mx-auto">
          <div className="max-w-5xl mx-auto space-y-6 md:space-y-10">
            <div>
              <h2 className="text-3xl md:text-6xl lg:text-8xl font-bold leading-tight tracking-tighter text-white">
                Your Prosperity, <br /> 
                <span className="text-gradient-gold">Our Priority.</span>
              </h2>
            </div>
            
            <p className="text-base md:text-xl text-blue-100/80 leading-relaxed font-medium max-w-3xl mx-auto px-4">
              Join a growing community of <span className="text-white font-black">2,500+ members</span> on a secure, high-yield path to financial freedom.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-2">
              <Link href="/membership" className="btn-premium gold-gradient text-white shadow-xl shadow-secondary/40 text-sm md:text-base">
                Join the Society Today
              </Link>
              <Link href="/contact" className="btn-premium border-2 border-white/30 text-white hover:bg-white hover:text-primary backdrop-blur-xl text-sm md:text-base">
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates Section */}
      <section className="py-10 md:py-16 container">
        <div className="flex flex-col items-center text-center mb-8 md:mb-12 space-y-3">
           <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-[0.3em]">Latest Happenings</div>
           <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">Stay <span className="text-gradient-gold">Updated.</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
          {/* News Item 1 */}
          <div className="group space-y-4 cursor-pointer bg-white p-5 md:p-6 rounded-[2rem] md:rounded-[3rem] shadow-lg border border-gray-50">
            <div className="aspect-[16/9] relative rounded-xl md:rounded-[2rem] overflow-hidden">
              <Image src="/images/community.png" alt="Update" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="space-y-2">
               <div className="text-secondary text-[10px] font-black uppercase tracking-[0.3em]">May 12, 2026</div>
               <h3 className="text-lg md:text-xl font-bold text-primary leading-tight">Small Business Loan Success Stories</h3>
               <p className="text-gray-500 text-sm font-medium leading-relaxed line-clamp-2">Providing the capital for local entrepreneurs to flourish and grow in Nalbari district.</p>
            </div>
          </div>

          {/* News Item 2 */}
          <div className="group space-y-4 cursor-pointer bg-white p-5 md:p-6 rounded-[2rem] md:rounded-[3rem] shadow-lg border border-gray-100">
            <div className="aspect-[16/9] relative rounded-xl md:rounded-[2rem] overflow-hidden">
              <Image src="/images/hero.png" alt="Update" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="space-y-2">
               <div className="text-secondary text-[10px] font-black uppercase tracking-[0.3em]">May 08, 2026</div>
               <h3 className="text-lg md:text-xl font-bold text-primary leading-tight">Annual Dividend Distribution for Members</h3>
               <p className="text-gray-500 text-sm font-medium leading-relaxed line-clamp-2">Rewarding our community with a share of the society's success for the financial year.</p>
            </div>
          </div>

          {/* Notice Board */}
          <div>
             <NoticeBoard />
          </div>
        </div>

        <div className="mt-8 flex justify-center">
           <Link href="/gallery" className="text-primary font-black uppercase text-[10px] tracking-[0.4em] hover:text-secondary transition-all flex items-center gap-3">
              View All Updates <ArrowRight size={16} className="ml-1" />
           </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-10 md:py-16 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
        <div className="container max-w-5xl relative z-10">
           <div className="text-center mb-8 md:mb-12 space-y-3">
             <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">Common <span className="text-gradient-gold">Queries.</span></h2>
             <p className="text-blue-100/50 text-base font-medium">Everything you need to know about our society rules.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {[
                { q: "Is ZG Thrift govt. registered?", a: "Yes, we are registered under No: CNTC.413/2025-2026/45, operating under the RCS, Assam." },
                { q: "How to apply for a loan?", a: "Visit our office with basic KYC docs or apply through our portal." },
                { q: "What is the FD rate?", a: "We offer competitive rates up to 9.2% p.a. for all members." },
                { q: "Who can join the society?", a: "Any permanent resident of Nalbari district with valid KYC can apply for membership." }
              ].map((faq, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-xl rounded-2xl md:rounded-[2rem] p-5 md:p-8 border border-white/10 hover:bg-white/10 transition-all">
                   <div className="space-y-2 md:space-y-3">
                      <span className="font-bold text-secondary text-lg md:text-xl block">{faq.q}</span>
                      <p className="text-blue-100/60 leading-relaxed text-sm md:text-base font-medium">{faq.a}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="relative w-full py-10 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em]">Visit Our Office</div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">Find Us in <br /><span className="text-gradient-gold">Nalbari.</span></h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3 justify-center lg:justify-start">
                  <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                    <MapPin size={16} />
                  </div>
                  <p className="text-gray-500 font-medium text-base leading-relaxed text-left">
                    Vill-No-1 Kandhbari, P.O.-Mukalmua, <br />
                    Dist-Nalbari, Assam, 781126
                  </p>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Phone size={16} />
                  </div>
                  <p className="text-gray-500 font-bold text-base">+91 98648 50992</p>
                </div>
              </div>
              <Link href="/contact" className="btn-premium bg-primary text-white inline-flex shadow-lg text-sm">Get Directions</Link>
            </div>
            
            <div className="lg:col-span-8">
              <div className="h-[260px] md:h-[450px] w-full rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-4 border-gray-50">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114545.24925721865!2d91.2483842!3d26.2116035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3759033333333333%3A0x3333333333333333!2sMukalmua%2C%20Assam!5e0!3m2!1sen!2sin!4v1715580000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative w-full py-10 md:py-16 bg-gray-50/30">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
             <div className="space-y-5 md:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em]">Reach Out</div>
                <h2 className="text-3xl md:text-5xl font-bold text-primary leading-tight tracking-tighter">Ready to <br /><span className="text-gradient-gold">Connect?</span></h2>
                <p className="text-gray-500 text-base font-medium leading-relaxed">
                   Fill out the form and our representative will get back to you within 24 hours.
                </p>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                      <ShieldCheck size={16} />
                   </div>
                   <span className="text-sm font-bold text-primary">Secure &amp; Confidential Handling</span>
                </div>
             </div>

             <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 shadow-xl border border-gray-100 relative overflow-hidden">
                <form className="space-y-5">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                         <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
                         <input type="text" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-sm" placeholder="John Doe" />
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Phone</label>
                         <input type="tel" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-sm" placeholder="+91 00000 00000" />
                      </div>
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email</label>
                      <input type="email" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-sm" placeholder="john@example.com" />
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Message</label>
                      <textarea rows={3} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium resize-none text-sm" placeholder="How can we help?"></textarea>
                   </div>
                   <button className="w-full btn-premium bg-primary text-white flex items-center justify-center gap-2 shadow-xl shadow-primary/20">
                      Send Message <Send size={16} />
                   </button>
                </form>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
