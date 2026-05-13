"use client";

import { useState } from "react";
import { Calculator, TrendingUp, ChevronRight, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function InterestCalculator() {
  const [type, setType] = useState<"RD" | "FD">("RD");
  const [amount, setAmount] = useState(5000);
  const [tenure, setTenure] = useState(12);
  const [rate, setRate] = useState(8.5);

  // Simple calculation logic
  const calculateTotal = () => {
    if (type === "RD") {
      // Approximate RD calculation
      const n = tenure;
      const r = rate / 100 / 12;
      const total = amount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      return Math.round(total);
    } else {
      // FD calculation: P * (1 + r/n)^(nt)
      const r = rate / 100;
      const n = 4; // Quarterly compounding
      const t = tenure / 12;
      const total = amount * Math.pow(1 + r / n, n * t);
      return Math.round(total);
    }
  };

  const totalValue = calculateTotal();
  const totalInvestment = type === "RD" ? amount * tenure : amount;
  const totalInterest = totalValue - totalInvestment;

  return (
    <div className="space-y-10">
      {/* Type Switcher */}
      <div className="flex p-2 bg-white rounded-3xl shadow-inner border border-gray-100 max-w-sm">
        {["RD", "FD"].map((t) => (
          <button
            key={t}
            onClick={() => setType(t as "RD" | "FD")}
            className={`flex-1 py-4 rounded-2xl font-extrabold text-sm transition-all ${
              type === t 
              ? "bg-primary text-white shadow-lg scale-[1.02]" 
              : "text-gray-400 hover:text-primary"
            }`}
          >
            {t === "RD" ? "Recurring Deposit" : "Fixed Deposit"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                {type === "RD" ? "Monthly Savings" : "Lump Sum Amount"}
              </label>
              <div className="text-2xl font-extrabold text-primary">₹{amount.toLocaleString()}</div>
            </div>
            <input 
              type="range" 
              min={type === "RD" ? 500 : 5000} 
              max={type === "RD" ? 50000 : 500000} 
              step={500}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-secondary h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Tenure (Months)</label>
              <div className="text-2xl font-extrabold text-primary">{tenure} Months</div>
            </div>
            <input 
              type="range" 
              min={6} 
              max={60} 
              step={6}
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-secondary h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Interest Rate (% p.a.)</label>
              <div className="text-2xl font-extrabold text-primary">{rate}%</div>
            </div>
            <input 
              type="range" 
              min={5} 
              max={15} 
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-secondary h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16"></div>
          
          <div className="space-y-6 relative z-10">
             <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest">
                <TrendingUp size={16} /> Estimation Result
             </div>
             
             <div>
                <div className="text-gray-400 text-sm font-bold mb-1">Maturity Value</div>
                <div className="text-5xl font-extrabold text-primary tracking-tighter">₹{totalValue.toLocaleString()}</div>
             </div>

             <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50">
                <div>
                   <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Principal</div>
                   <div className="text-lg font-bold text-gray-800">₹{totalInvestment.toLocaleString()}</div>
                </div>
                <div>
                   <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Interest</div>
                   <div className="text-lg font-bold text-green-600">+ ₹{totalInterest.toLocaleString()}</div>
                </div>
             </div>
          </div>

          <div className="pt-10">
             <button className="w-full py-5 rounded-2xl bg-primary text-white font-extrabold flex items-center justify-center gap-2 hover:bg-brand-blue transition-all shadow-xl shadow-primary/20 group">
                Invest Now <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
