"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Events", "Community", "Achievements"];

const images = [
  { id: 1, title: "AGM 2025 Highlights", category: "Events", src: "/images/hero.png" },
  { id: 2, title: "Community Outreach", category: "Community", src: "/images/community.png" },
  { id: 3, title: "Certificate of Excellence", category: "Achievements", src: "/images/hero.png" },
  { id: 4, title: "New Branch Opening", category: "Events", src: "/images/community.png" },
  { id: 5, title: "Member Training Session", category: "Community", src: "/images/hero.png" },
  { id: 6, title: "Financial Literacy Workshop", category: "Community", src: "/images/community.png" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState<typeof images[0] | null>(null);

  const filteredImages = filter === "All" ? images : images.filter(img => img.category === filter);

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
               <Camera className="text-secondary w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em]">Our Visual Journey</span>
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Moments of <span className="text-gradient-gold">Impact.</span>
            </h1>
            <p className="text-base md:text-xl text-platinum/70 leading-relaxed max-w-3xl font-medium">
              A look back at the events and community milestones that define our society.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Gallery Grid */}
      <section className="py-10 md:py-16 container">
        <div className="flex justify-center flex-wrap gap-3 mb-8 md:mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-95",
                filter === cat 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-white text-primary border border-gray-100 hover:bg-gray-50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <div
                key={img.id}
                className="group relative h-[220px] md:h-[320px] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-lg border-2 border-white cursor-pointer bg-gray-100"
                onClick={() => setSelectedImg(img)}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex flex-col justify-end p-5 md:p-8">
                   <div className="text-[9px] font-black text-secondary uppercase tracking-[0.3em] mb-1">{img.category}</div>
                   <h3 className="text-base md:text-xl font-bold text-white">{img.title}</h3>
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                   <Maximize2 size={14} />
                </div>
              </div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Milestones Banner */}
      <section className="container pb-10 md:pb-20">
         <div className="blue-gradient rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 lg:p-20 relative overflow-hidden shadow-2xl text-center">
            <div className="relative z-10 max-w-4xl mx-auto space-y-8">
               <h2 className="text-2xl md:text-5xl font-bold leading-tight tracking-tighter text-white">
                  Capturing the <span className="text-gradient-gold">Pulse</span> of our Society.
               </h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: "Active Members", value: "2,500+" },
                    { label: "Events Held", value: "50+" },
                    { label: "Awards Won", value: "12" },
                    { label: "Growth", value: "45%" }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-1">
                       <div className="text-2xl md:text-3xl font-bold text-white tracking-tighter">{stat.value}</div>
                       <div className="text-[9px] font-black text-secondary uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12 bg-primary/95 backdrop-blur-3xl"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-all z-[210]"
              onClick={() => setSelectedImg(null)}
            >
              <X size={20} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-5xl w-full h-full max-h-[80vh] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImg.src}
                alt={selectedImg.title}
                fill
                className="object-contain md:object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-primary/90 to-transparent">
                 <div className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-1">{selectedImg.category}</div>
                 <h3 className="text-xl md:text-3xl font-bold text-white">{selectedImg.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
