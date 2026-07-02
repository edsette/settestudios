"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[9996] transition-all duration-500 ${
      scrolled ? "bg-[#120D06]/80 backdrop-blur-xl border-b border-[#353112]/50" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <a href="#" className="relative z-10">
            <span className="text-lg lg:text-xl font-display tracking-[0.15em] text-[#F4F4F2]">
              Sette<span className="text-[#EBED7C]">Studios</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-[#817C61] hover:text-[#EBED7C] transition-colors duration-300 tracking-wider uppercase">{link.label}</a>
            ))}
            <a href="#contact" className="ml-4 px-6 py-2.5 text-sm border border-[#EBED7C]/30 text-[#EBED7C] rounded-full hover:bg-[#EBED7C]/10 transition-all duration-300 tracking-wider uppercase">Get in Touch</a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden relative z-10 w-8 h-8 flex flex-col items-center justify-center gap-1.5" aria-label="Toggle menu">
            <motion.span animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="w-6 h-[1.5px] bg-[#F4F4F2] block" />
            <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-[1.5px] bg-[#F4F4F2] block" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="w-6 h-[1.5px] bg-[#F4F4F2] block" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 bg-[#120D06]/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 lg:hidden">
            {navLinks.map((link, i) => (
              <motion.a key={link.label} href={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} onClick={() => setMenuOpen(false)} className="text-2xl text-[#F4F4F2] hover:text-[#EBED7C] transition-colors tracking-wider uppercase">{link.label}</motion.a>
            ))}
            <motion.a href="#contact" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} onClick={() => setMenuOpen(false)} className="mt-4 px-8 py-3 border border-[#EBED7C]/40 text-[#EBED7C] rounded-full text-lg tracking-wider uppercase">Get in Touch</motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}