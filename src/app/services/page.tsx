"use client";

import { 
  Wallet, Landmark, HandCoins, 
  ShieldCheck, CheckCircle2,
  ArrowRight, Sparkles, TrendingUp, Zap, ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Services() {
  const savings = [
    {
      title: "Recurring Deposits",
      icon: <HandCoins />,
      desc: "Perfect for disciplined savings. Invest a fixed amount monthly and earn compounded interest.",
      rate: "8.5%",
      tags: ["Safe", "Monthly"]
    },
    {
      title: "Fixed Deposits",
      icon: <Landmark />,
      desc: "Guaranteed high returns for your lump sum investments. Secure growth with total peace of mind.",
      rate: "9.2%",
      tags: ["High Yield", "Secure"]
    },
    {
      title: "Daily Savings",
      icon: <Wallet />,
      desc: "Doorstep collection designed for traders. Save your daily profits easily and effectively.",
      rate: "7.0%",
      tags: ["Doorstep", "Liquid"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-primary pt-28 md:pt-40 pb-14 md:pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"></div>
        <div className="container relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md mb-6 border border-white/20">
               <Zap className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Financial Products</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Wealth <span className="text-gradient-gold">Solutions.</span>
            </h1>
            <p className="text-base md:text-xl text-platinum/70 leading-relaxed max-w-3xl mx-auto font-medium">
              Explore our range of secure savings and ethical credit solutions designed to empower your financial future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Savings Grid */}
      <section id="savings" className="py-10 md:py-16 container">
        <div className="flex flex-col items-center text-center mb-8 md:mb-14 max-w-4xl mx-auto space-y-3">
           <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-[0.3em]">Savings Schemes</div>
           <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">Grow Your <span className="text-gradient-gold">Capital.</span></h2>
           <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed">High-yield, government-registered savings schemes for every member of the community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {savings.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 shadow-lg border border-gray-100 flex flex-col group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6 md:mb-8 relative z-10">
                 <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    {item.icon}
                 </div>
                 <div className="flex gap-2">
                    {item.tags.map(tag => (
                       <span key={tag} className="text-[9px] font-black text-secondary border border-secondary/20 px-2 py-0.5 rounded-full uppercase tracking-widest">{tag}</span>
                    ))}
                 </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 relative z-10">{item.title}</h3>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-6 flex-grow font-medium relative z-10">{item.desc}</p>
              
              <div className="bg-primary p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] text-white relative overflow-hidden">
                <div className="relative z-10">
                   <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] block mb-1">Interest Rate</span>
                   <div className="flex items-end gap-2">
                      <span className="text-4xl md:text-5xl font-bold tracking-tighter">{item.rate}</span>
                      <span className="text-xs font-bold text-blue-200/60 pb-1 uppercase">p.a.</span>
                   </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between relative z-10">
                 <Link href="/contact" className="text-primary font-black uppercase text-[10px] tracking-[0.3em]">Inquire Now</Link>
                 <ArrowRight size={16} className="text-secondary" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Credit Section */}
      <section id="credit" className="container pb-10 md:pb-20">
         <div className="blue-gradient rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 lg:p-20 relative overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-14 items-center">
               <div className="space-y-5 text-center lg:text-left">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-secondary mx-auto lg:mx-0">
                     <Zap size={24} />
                  </div>
                  <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tighter text-white">Credit at Your <br /> <span className="text-gradient-gold">Command.</span></h2>
                  <p className="text-base md:text-lg text-blue-100/70 leading-relaxed font-medium">
                     Quick approval loans for personal, agricultural, and business needs. Minimal paperwork, maximum trust.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                     {["Fast Approval", "Low Interest", "Flexible Terms"].map(t => (
                       <div key={t} className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black text-blue-100 uppercase tracking-widest">
                          <CheckCircle2 size={12} className="text-secondary" /> {t}
                       </div>
                     ))}
                  </div>
               </div>
               <div className="bg-white/5 backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 border border-white/10 space-y-6">
                  <div className="space-y-5">
                     {[
                       { t: "Personal Loans", s: "Emergency, Education, Health" },
                       { t: "Agricultural Credit", s: "Crop, Machinery, Livestock" },
                       { t: "Business Finance", s: "SME Growth, Working Capital" }
                     ].map((l, i) => (
                       <div key={i} className="flex justify-between items-center pb-4 border-b border-white/10 last:border-0 last:pb-0">
                          <div className="space-y-0.5">
                             <div className="text-lg md:text-xl font-bold text-white">{l.t}</div>
                             <div className="text-[10px] text-blue-100/40 font-black uppercase tracking-widest">{l.s}</div>
                          </div>
                          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center"><ChevronRight size={16} className="text-white/50" /></div>
                       </div>
                     ))}
                  </div>
                  <Link href="/contact" className="w-full btn-premium gold-gradient text-white text-center flex justify-center shadow-xl shadow-secondary/30 text-sm">
                     Apply for Loan
                  </Link>
               </div>
            </div>
         </div>
      </section>

      {/* Calculator Teaser */}
      <section className="py-10 md:py-16 container text-center space-y-5">
         <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mx-auto">
            <TrendingUp size={28} />
         </div>
         <h2 className="text-2xl md:text-4xl font-bold text-primary tracking-tighter">Plan Your Future Returns.</h2>
         <p className="text-gray-500 text-base font-medium max-w-xl mx-auto leading-relaxed">Use our interest estimator to calculate exactly how much your savings will grow.</p>
         <Link href="/resources" className="btn-premium bg-primary text-white shadow-xl shadow-primary/20 text-sm inline-block">Go to Calculator</Link>
      </section>
    </div>
  );
}
