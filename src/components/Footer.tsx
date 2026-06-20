import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Users, Globe, Info } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white flex items-center justify-center border border-secondary/30 relative">
                <Image 
                  src="/logo.png" 
                  alt="ZG Thrift Logo" 
                  width={48} 
                  height={48} 
                  className="object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-white">
                  ZG THRIFT & CREDIT
                </span>
                <span className="text-[10px] font-medium text-secondary tracking-widest">
                  CO-OPERATIVE SOCIETY
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering our community through financial inclusion, community savings, and affordable credit solutions since 2025.
            </p>
            <div className="text-xs text-secondary font-semibold">
              Reg No: CNTC.413/2025-2026/45
            </div>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-secondary transition-colors"><Globe size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Users size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Mail size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Info size={20} /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-secondary">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Our Services", href: "/services" },
                { name: "Leadership", href: "/leadership" },
                { name: "Resources", href: "/resources" },
                { name: "Gallery", href: "/gallery" },
                { name: "Contact Us", href: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-secondary">Our Services</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Recurring Deposits (RD)</li>
              <li>Fixed Deposits (FD)</li>
              <li>Daily Savings Scheme</li>
              <li>Personal Loans</li>
              <li>Agricultural Loans</li>
              <li>Small Business Loans</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-secondary">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-400">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span className="text-sm">
                  Vill-No-1 Kandhbari, PO-Kandhbari, PS Mukalmua, District Nalbari, Assam.
                </span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Phone className="text-secondary shrink-0" size={20} />
                <span className="text-sm">+91 98648 50993</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Mail className="text-secondary shrink-0" size={20} />
                <span className="text-sm">zgthriftandcredit@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          <p>© {currentYear} ZG Thrift & Credit Co-operative Society. All Rights Reserved.</p>
          <p>
            Developed by <Link href="https://www.fillosoft.com" target="_blank" className="text-secondary hover:text-white transition-colors">Fillosoft</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
