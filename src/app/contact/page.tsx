"use client";

import { MapPin, Phone, Mail, Clock, Send, Globe, MessageSquare, Headphones, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-primary pt-28 md:pt-40 pb-14 md:pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"></div>
        <div className="container relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md mb-8 border border-white/20">
               <Headphones className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Support Center</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Get in <span className="text-gradient-gold">Touch.</span>
            </h1>
            <p className="text-lg md:text-2xl text-platinum/70 leading-relaxed max-w-3xl font-medium">
              Have questions or need assistance? Our team is here to provide the support you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 md:py-16 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 md:gap-24">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
               <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tighter">Visit Our <br />Office.</h2>
               <p className="text-gray-500 text-lg font-medium leading-relaxed">Our headquarters is located in the heart of Mukalmua, Nalbari. Stop by for a cup of tea and a financial consultation.</p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <MapPin />, label: "Headquarters", value: "Vill-No-1 Kandhbari, P.O.-Mukalmua, Dist-Nalbari, Assam, 781126" },
                { icon: <Phone />, label: "Call Us", value: "+91 98648 50993" },
                { icon: <Mail />, label: "Email Support", value: "zgthriftandcredit@gmail.com" },
                { icon: <Clock />, label: "Working Hours", value: "Mon - Sat: 10:00 AM - 05:00 PM" },
              ].map((item, i) => (
                <div 
                  key={i}
                  className="flex gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-1">{item.label}</div>
                    <div className="text-base md:text-lg font-bold text-primary">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-10 rounded-[3rem] bg-gray-900 text-white relative overflow-hidden shadow-2xl group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
               <div className="relative z-10 space-y-6">
                  <h4 className="text-2xl font-bold tracking-tighter">Emergency Support?</h4>
                  <p className="text-blue-100/50 font-medium">For urgent matters regarding your account, call our 24/7 hotline.</p>
                  <div className="text-3xl font-bold text-secondary">+91 98648 50993</div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[4rem] p-10 md:p-16 shadow-2xl border border-gray-50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-secondary/5 rounded-br-full -ml-16 -mt-16"></div>
              
              <form className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Phone Number</label>
                    <input type="tel" className="w-full bg-gray-50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium" placeholder="+91 00000 00000" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Email Address</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Subject</label>
                  <select className="w-full bg-gray-50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium appearance-none">
                    <option>General Inquiry</option>
                    <option>Membership Application</option>
                    <option>Loan Query</option>
                    <option>Savings Schemes</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Your Message</label>
                  <textarea rows={5} className="w-full bg-gray-50 border border-gray-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all font-medium resize-none" placeholder="How can we help you today?"></textarea>
                </div>

                <button className="w-full btn-premium bg-primary text-white flex items-center justify-center gap-3 text-lg py-6 shadow-2xl shadow-primary/20 group">
                  Send Message <Send size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10 md:py-16">
         <div className="h-[300px] md:h-[500px] rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-xl border-4 border-white relative group">
            <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114545.24925721865!2d91.2483842!3d26.2116035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3759033333333333%3A0x3333333333333333!2sMukalmua%2C%20Assam!5e0!3m2!1sen!2sin!4v1715580000000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               className="grayscale group-hover:grayscale-0 transition-all duration-1000"
            ></iframe>
         </div>
      </section>
    </div>
  );
}
