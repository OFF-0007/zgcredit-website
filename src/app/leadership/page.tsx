"use client";

import Image from "next/image";
import Link from "next/link";
import { Users, ChevronRight, Quote, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const leaders = [
  {
    name: "Mainul Hoque",
    role: "President",
    bio: "Driving the strategic vision and regulatory excellence of the society since its inception.",
    img: "/images/Mainul Hoque, President.jpeg"
  },
  {
    name: "Saddam Hussain",
    role: "Secretary",
    bio: "Ensuring operational transparency and maintaining the highest standards of member welfare.",
    img: "/images/Saddam Hussain, Secretary.jpeg"
  },
  {
    name: "SOYED MUNJUR HASSAN",
    role: "Treasurer",
    bio: "Expertly managing fund allocation and ensuring the long-term financial health of our community.",
    img: "/images/SOYED MUNJUR HASSAN.jpeg"
  },
  {
    name: "Shahadat Hussain Talukdar",
    role: "Executive Member",
    bio: "Overseeing membership growth and strategic partnerships across Nalbari.",
    img: "/images/Shahadat Hussain Talukdar.jpeg"
  },
  {
    name: "Rashid Ali",
    role: "Executive Member",
    bio: "Dedicated to the implementation of ethical credit policies and community outreach.",
    img: "/images/Rashid Ali.jpeg"
  },
  {
    name: "Rejaul karim",
    role: "Executive Member",
    bio: "Providing oversight on administrative compliance and member services.",
    img: "/images/Rejaul karim.jpeg"
  },
  {
    name: "Rafiqul Islam",
    role: "Executive Member",
    bio: "Driving innovation in savings schemes and doorstep collection services.",
    img: "/images/Rafiqul Islam.jpeg"
  },
  {
    name: "Farid Ali",
    role: "Member",
    bio: "Contributing to the board with years of experience in community co-operatives.",
    img: "/images/Farid Ali.jpeg"
  },
  {
    name: "Hafizur Rahman",
    role: "Member",
    bio: "Focused on member education and financial literacy programs.",
    img: "/images/Hafizur Rahman.jpeg"
  },
  {
    name: "Ushuf Ali",
    role: "Member",
    bio: "Supporting the society's mission through local community engagement.",
    img: "/images/Ushuf Ali.jpeg"
  }
];

export default function Leadership() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-primary pt-28 md:pt-40 pb-14 md:pb-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"></div>
        <div className="container relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md mb-8 border border-white/20">
               <Users className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Board of Governance</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              The <span className="text-gradient-gold">Visionaries.</span>
            </h1>
            <p className="text-lg md:text-2xl text-platinum/70 leading-relaxed max-w-3xl font-medium">
              Meet the dedicated team working tirelessly to ensure the financial prosperity and security of our community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Senior Leadership Section */}
      <section className="pt-12 pb-8 container">
        <div className="flex flex-col items-center text-center mb-12 space-y-2">
           <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-[0.3em]">Senior Administration</div>
           <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">Core <span className="text-gradient-gold">Leadership.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {leaders.slice(0, 2).map((leader, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white rounded-[2.5rem] p-4 md:p-6 shadow-xl border border-gray-100 relative overflow-hidden"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50 border border-gray-100">
                  <Image 
                    src={leader.img} 
                    alt={leader.name} 
                    fill 
                    className="object-contain p-1" 
                  />
                </div>

                <div className="space-y-2">
                   <div className="inline-block px-3 py-0.5 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-[0.4em]">{leader.role}</div>
                   <h3 className="text-2xl md:text-3xl font-bold text-primary leading-tight">{leader.name}</h3>
                   <p className="text-gray-500 text-sm leading-relaxed font-medium max-w-sm">{leader.bio}</p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Board of Members Grid */}
      <section className="pb-20 pt-12 container">
        <div className="flex flex-col items-center text-center mb-10 space-y-2 border-t border-gray-100 pt-16">
           <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em]">Governance Board</div>
           <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tighter">Executive <span className="text-gradient-gold">Committee.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaders.slice(2).map((leader, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2rem] p-4 shadow-lg border border-gray-50 flex flex-col relative overflow-hidden"
            >
              <div className="relative aspect-[4/5] w-full rounded-[1.2rem] overflow-hidden mb-4 bg-gray-50 border border-gray-50">
                <Image 
                  src={leader.img} 
                  alt={leader.name} 
                  fill 
                  className="object-contain p-1" 
                />
              </div>

              <div className="space-y-2 text-center flex-grow">
                 <div className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">{leader.role}</div>
                 <h2 className="text-xl font-bold text-primary">{leader.name}</h2>
                 <p className="text-gray-500 text-[13px] leading-relaxed font-medium line-clamp-3">{leader.bio}</p>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

      {/* Visionary Banner */}
      <section className="container pb-20">
         <div className="blue-gradient rounded-[2.5rem] md:rounded-[5rem] p-10 md:p-32 relative overflow-hidden shadow-2xl group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-10 md:space-y-16">
               <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-white/10 flex items-center justify-center text-secondary mx-auto shadow-2xl">
                  <Quote size={32} className="fill-secondary" />
               </div>
               <h2 className="text-3xl md:text-7xl font-bold leading-tight md:leading-none tracking-tighter text-white">
                  "Our strength lies in <span className="text-gradient-gold">our collective trust.</span> Together, we build a legacy of economic resilience."
               </h2>
               <div className="pt-8 flex flex-col items-center">
                  <div className="text-xl font-bold text-white mb-2">The Board of Governance</div>
                  <div className="text-[10px] font-black text-secondary uppercase tracking-[0.5em]">ZG Thrift & Credit Co-operative Society</div>
               </div>
            </div>
         </div>
      </section>

      {/* Join the Mission */}
      <section className="section-padding container">
         <div className="bg-gray-50 rounded-[4rem] p-12 md:p-20 border border-gray-100 flex flex-col items-center text-center space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-br-full -ml-32 -mt-32"></div>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em]">Become a Part</div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tighter">Help Us Build a Better Community.</h2>
            <p className="text-gray-500 text-xl font-medium max-w-2xl leading-relaxed">We are always looking for dedicated members to participate in our committees and help shape the society's future.</p>
            <div className="pt-8">
               <Link href="/contact" className="btn-premium bg-primary text-white flex items-center gap-3 px-12 group">
                  Contact Governance <ChevronRight className="group-hover:translate-x-2 transition-transform" />
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}
