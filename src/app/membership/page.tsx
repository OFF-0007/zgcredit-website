"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  ShieldCheck, CheckCircle2, UserPlus, 
  FileText, ArrowRight, Zap, Sparkles 
} from "lucide-react";
import { motion } from "framer-motion";

export default function Membership() {
  const steps = [
    {
      title: "Submit KYC",
      desc: "Provide Aadhaar, PAN, and address proof for verification.",
      icon: <FileText size={24} />
    },
    {
      title: "Fill Application",
      desc: "Complete the membership form at our branch or online.",
      icon: <UserPlus size={24} />
    },
    {
      title: "Initial Deposit",
      desc: "Deposit the minimum share capital to activate account.",
      icon: <ShieldCheck size={24} />
    }
  ];

  const benefits = [
    "High-yield RD & FD interest rates",
    "Access to low-interest personal & business loans",
    "Quarterly dividend on share capital",
    "Doorstep collection for daily savings",
    "Equal voting rights in society decisions",
    "Secure & transparent fund management"
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-primary pt-28 md:pt-40 pb-14 md:pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"></div>
        <div className="container relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md mb-8 border border-white/20">
               <UserPlus className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Society Membership</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Join the <span className="text-gradient-gold">Community.</span>
            </h1>
            <p className="text-lg md:text-2xl text-platinum/70 leading-relaxed max-w-3xl font-medium">
              Become a part of Nalbari's fastest-growing co-operative society and secure your financial future today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10 md:py-20 container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em]">Exclusive Perks</div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">Why Join <br /><span className="text-gradient-gold">ZG Thrift?</span></h2>
              <p className="text-gray-500 text-lg font-medium leading-relaxed">Membership is more than just an account; it's a stake in our collective prosperity.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-sm font-bold text-primary">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image 
                src="/images/community.png" 
                alt="Community Membership" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 hidden md:block animate-float">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white">
                     <Zap size={28} />
                  </div>
                  <div>
                     <div className="text-2xl font-black text-primary">2,500+</div>
                     <div className="text-[10px] font-black text-secondary uppercase tracking-widest">Active Members</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-10 md:py-20 bg-gray-50 border-y border-gray-100">
        <div className="container">
          <div className="flex flex-col items-center text-center mb-12 md:mb-20 max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">3 Steps to <span className="text-gradient-gold">Start.</span></h2>
            <p className="text-gray-500 text-lg font-medium">We've simplified the onboarding process to get you started within 24 hours.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 hidden md:block"></div>
            
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 rounded-[2rem] bg-white shadow-xl flex items-center justify-center text-primary border-4 border-gray-50 group hover:bg-primary hover:text-white transition-all duration-500">
                  {step.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-primary">{step.title}</h3>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-10 md:py-20 container text-center">
        <div className="blue-gradient rounded-[2.5rem] md:rounded-[5rem] p-10 md:p-32 space-y-10 relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -ml-32 -mt-32"></div>
           <div className="relative z-10 max-w-4xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-7xl font-bold leading-tight tracking-tighter text-white">
                Ready to Invest in <br /><span className="text-gradient-gold">Your Success?</span>
              </h2>
              <p className="text-base md:text-xl text-blue-100/70 font-medium">
                Download the application form or visit our branch to start your journey today.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-premium gold-gradient text-white shadow-xl shadow-secondary/40">
                  Contact Us Now
                </Link>
                <Link href="/resources" className="btn-premium border-2 border-white/30 text-white hover:bg-white hover:text-primary backdrop-blur-xl">
                  Download Form
                </Link>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
