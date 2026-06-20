"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Leadership", href: "/leadership" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
  { name: "Resources", href: "/resources" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] p-4 md:p-6">
      {/* Navbar Container */}
      <div 
        className={cn(
          "mx-auto transition-all duration-700 ease-in-out relative z-[110]",
          scrolled 
            ? "max-w-6xl rounded-full dark-glass py-3 px-8 shadow-2xl border-white/20 scale-[0.98]" 
            : "max-w-full rounded-[2.5rem] bg-primary py-4 px-6 md:px-12 border border-white/5 shadow-xl"
        )}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-white overflow-hidden flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500 relative">
              <Image 
                src="/logo.png" 
                alt="ZG Thrift Logo" 
                width={48} 
                height={48}
                className="object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-white">
                ZG THRIFT
              </span>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary">
                & CREDIT SOCIETY
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-black transition-all relative group uppercase tracking-[0.2em]",
                  pathname === link.href 
                    ? "text-secondary" 
                    : "text-white/70 hover:text-white"
                )}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div 
                    layoutId="nav-glow"
                    className="absolute inset-0 bg-white/5 rounded-full z-[-1]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link 
              href="/membership" 
              className="hidden md:flex items-center gap-2 px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-widest bg-white text-primary hover:bg-secondary hover:text-white transition-all shadow-xl active:scale-95"
            >
              Join Us <ArrowRight size={14} />
            </Link>
            
            <button 
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(!isOpen);
              }}
              className="lg:hidden w-12 h-12 rounded-xl flex items-center justify-center bg-white/10 text-white backdrop-blur-md border border-white/20 relative z-[120] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] lg:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-24 left-4 right-4 bg-primary rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden lg:hidden z-[105] p-6"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl text-sm font-bold transition-all uppercase tracking-widest",
                      pathname === link.href 
                        ? "bg-secondary text-white shadow-lg" 
                        : "text-blue-100 hover:bg-white/5"
                    )}
                  >
                    {link.name}
                    <ArrowRight className={cn("transition-transform", pathname === link.href ? "opacity-100" : "opacity-20")} size={14} />
                  </Link>
                ))}
                <Link 
                  href="/membership"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-3 w-full bg-white text-primary py-5 rounded-2xl font-black text-lg shadow-2xl mt-4"
                >
                  JOIN NOW <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
