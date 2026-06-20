"use client";

import Image from "next/image";
import { ShieldCheck, Target, Eye, Sparkles, Award, Users } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-primary pt-28 md:pt-40 pb-14 md:pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"></div>
        <div className="container relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md mb-6 border border-white/20">
               <Sparkles className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Our Legacy of Trust</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Built for the <br /> <span className="text-gradient-gold">Community.</span>
            </h1>
            <p className="text-base md:text-xl text-platinum/70 leading-relaxed max-w-3xl font-medium">
              Since 2025, ZG Thrift and Credit Co-operative Society has been a beacon of financial hope and stability in Nalbari.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="container -mt-10 md:-mt-16 relative z-20 pb-10 md:pb-20">
        <div className="bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-gray-100">
          <div className="relative h-[240px] md:h-[400px] lg:h-auto overflow-hidden">
            <Image 
              src="/images/community.png" 
              alt="About ZG Thrift" 
              fill 
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent"></div>
          </div>
          <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
               <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight tracking-tighter">A Vision for <span className="text-gradient-gold">Prosperity.</span></h2>
               <div className="w-16 h-1 bg-secondary rounded-full"></div>
            </div>
            <div className="space-y-4 text-gray-500 text-base md:text-lg leading-relaxed font-medium">
              <p>
                ZG Thrift and Credit Co-operative Society was founded with a single, powerful goal: to provide affordable and accessible financial tools to every hardworking individual in our region.
              </p>
              <p>
                Registered under No: CNTC.413/2025-2026/45, we are governed by the members, for the members. Every decision we make is rooted in the shared economic upliftment of our local community.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-50">
              <div className="space-y-1">
                 <div className="text-3xl font-bold text-primary tracking-tighter">2025</div>
                 <div className="text-[10px] font-black text-secondary uppercase tracking-widest">Year Founded</div>
              </div>
              <div className="space-y-1">
                 <div className="text-2xl font-bold text-primary tracking-tighter">CNTC.413</div>
                 <div className="text-[10px] font-black text-secondary uppercase tracking-widest">Reg Certificate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="pb-10 md:pb-20 container">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { title: "Absolute Integrity", icon: <ShieldCheck size={28} />, desc: "Transparency is the core of our operations. Every member has full visibility into the society's growth.", color: "bg-white text-primary" },
              { title: "Our Mission", icon: <Target size={28} />, desc: "To build a secure financial umbrella for our members through professional fund management and fair credit policies.", color: "bg-primary text-white" },
              { title: "Our Vision", icon: <Eye size={28} />, desc: "To be Nalbari's most trusted partner in achieving generational wealth and community-wide economic resilience.", color: "bg-white text-primary" }
            ].map((v, i) => (
              <div 
                key={i}
                className={cn("p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-lg space-y-4 text-center md:text-left border border-gray-50 relative overflow-hidden", v.color)}
              >
                 <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mx-auto md:mx-0", i === 1 ? "bg-white/10 text-secondary" : "bg-primary/5 text-primary")}>
                    {v.icon}
                 </div>
                 <h3 className="text-xl md:text-2xl font-bold">{v.title}</h3>
                 <p className="text-base leading-relaxed font-medium opacity-70">{v.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* Legal Banner */}
      <section className="container pb-12 md:pb-20">
         <div className="blue-gradient rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 lg:p-20 relative overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-14 items-center">
               <div className="space-y-4 text-center lg:text-left">
                  <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tighter text-white">Legally Secure. <br /><span className="text-gradient-gold">Governed.</span></h2>
                  <p className="text-base md:text-lg text-blue-100/70 leading-relaxed font-medium">
                     We operate with strict adherence to the Co-operative Societies Act, ensuring your investments are always protected.
                  </p>
               </div>
               <div className="bg-white/5 backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 border border-white/10 space-y-6">
                  <div className="space-y-1">
                     <div className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-1">Registered Name</div>
                     <div className="text-lg md:text-xl font-bold text-white leading-tight">ZG Thrift and Credit Co-operative Society Limited</div>
                  </div>
                  <div className="space-y-1">
                     <div className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-1">Registration Number</div>
                     <div className="text-2xl md:text-3xl font-bold text-white tracking-tighter">CNTC.413/2025-26/45</div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-center lg:justify-start gap-3">
                     <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                     <span className="text-[10px] font-black text-blue-100 uppercase tracking-widest">Active &amp; Fully Compliant</span>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
