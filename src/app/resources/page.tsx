"use client";

import InterestCalculator from "@/components/InterestCalculator";
import { 
  FileText, Download, HelpCircle, ArrowRight, 
  Calculator, BookOpen, Scale
} from "lucide-react";
import { motion } from "framer-motion";

export default function Resources() {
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
               <BookOpen className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Member Toolkit</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Tools &amp; <span className="text-gradient-gold">Insights.</span>
            </h1>
            <p className="text-base md:text-xl text-platinum/70 leading-relaxed max-w-3xl font-medium">
              Everything you need to manage your membership, calculate returns, and stay informed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-10 md:py-16 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            <div className="space-y-3">
               <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tighter">Interest <br />Estimator.</h2>
               <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed">Plan your financial future with precision. Our calculator uses compounded interest logic to show your growth.</p>
            </div>
            
            <div className="space-y-3">
              {[
                { title: "RD Calculator", desc: "For monthly savings growth estimation." },
                { title: "FD Calculator", desc: "For lump-sum investment returns." },
                { title: "Daily Deposit", desc: "For small traders' profit savings." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 md:p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                   <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                      <Calculator size={18} />
                   </div>
                   <div>
                      <div className="font-bold text-primary text-base">{item.title}</div>
                      <div className="text-sm text-gray-500 font-medium">{item.desc}</div>
                   </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
             <InterestCalculator />
          </div>
        </div>
      </section>

      {/* Downloads Grid */}
      <section className="py-10 md:py-16 bg-gray-50 border-y border-gray-100">
        <div className="container">
          <div className="flex flex-col items-center text-center mb-8 md:mb-14 max-w-4xl mx-auto space-y-3">
             <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-[0.3em]">Document Center</div>
             <h2 className="text-2xl md:text-4xl font-bold text-primary tracking-tighter">Forms &amp; <span className="text-gradient-gold">Documents.</span></h2>
             <p className="text-gray-500 text-base font-medium">Download all necessary forms for membership and loan applications.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { title: "Membership Form", size: "2.4 MB", icon: <FileText /> },
              { title: "Loan Application", size: "1.8 MB", icon: <Scale /> },
              { title: "FD Opening Form", size: "1.2 MB", icon: <Download /> },
              { title: "Society Bylaws", size: "5.5 MB", icon: <BookOpen /> }
            ].map((doc, i) => (
              <div 
                key={i}
                className="bg-white p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-lg border border-gray-100 text-center space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary mx-auto group-hover:bg-primary group-hover:text-white transition-all duration-500">
                   {doc.icon}
                </div>
                <div>
                   <h3 className="font-bold text-primary text-sm md:text-base mb-0.5">{doc.title}</h3>
                   <span className="text-[9px] font-black text-secondary uppercase tracking-widest">{doc.size}</span>
                </div>
                <button className="w-full py-2.5 rounded-xl bg-gray-50 text-primary text-sm font-bold flex items-center justify-center gap-2 hover:bg-secondary hover:text-white transition-all">
                   Download <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Summary */}
      <section className="py-10 md:py-16 container">
        <div className="blue-gradient rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 lg:p-20 relative overflow-hidden shadow-2xl">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
              <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
                 <h2 className="text-2xl md:text-5xl font-bold leading-tight tracking-tighter text-white">Need <br /><span className="text-gradient-gold">Help?</span></h2>
                 <p className="text-base md:text-lg text-blue-100/70 leading-relaxed font-medium">Browse our detailed FAQ or reach out to our dedicated support team for assistance.</p>
                 <button className="btn-premium gold-gradient text-white shadow-xl shadow-secondary/30 text-sm">Ask a Question</button>
              </div>
              <div className="lg:col-span-7 space-y-3">
                 {[
                   "What documents are needed for KYC?",
                   "How is the daily deposit collected?",
                   "What is the tenure for loan repayment?",
                   "How to update nominee details?"
                 ].map((q, i) => (
                   <div key={i} className="bg-white/5 backdrop-blur-xl p-4 md:p-6 rounded-2xl border border-white/10 flex justify-between items-center cursor-pointer hover:bg-white/10 transition-all">
                      <span className="text-sm md:text-base font-bold text-white">{q}</span>
                      <ArrowRight size={16} className="text-white/40 shrink-0 ml-3" />
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
