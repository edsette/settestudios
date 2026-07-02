"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const browserRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = headlineRef.current?.querySelectorAll(".letter");
      if (letters) {
        gsap.fromTo(letters, { y: 120, opacity: 0, rotateX: -25 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.04, ease: "power4.out", delay: 0.2 });
      }
      gsap.fromTo(".hero-subtitle", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.8, ease: "power3.out" });
      gsap.fromTo(".hero-desc", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 1.1, ease: "power3.out" });
      gsap.fromTo(".hero-buttons", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 1.4, ease: "power3.out" });
      gsap.fromTo(browserRef.current, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.2, delay: 0.6, ease: "power4.out" });
    });
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!browserRef.current) return;
    const rect = browserRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(browserRef.current, { x: x * 20, y: y * 10, rotateX: -y * 4, rotateY: x * 4, duration: 1, ease: "power2.out" });
  };

  const text = "Build. Launch. Convert.";

  return (
    <section ref={containerRef} onMouseMove={handleMouseMove} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 lg:pt-0">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#EBED7C]/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#505715]/5 blur-[100px] pointer-events-none" />

      <div className="absolute top-20 left-[10%] w-2 h-2 rounded-full bg-[#EBED7C]/20 animate-float" />
      <div className="absolute top-40 right-[15%] w-1.5 h-1.5 rounded-full bg-[#787E3B]/30 animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-1/3 right-[20%] w-3 h-3 rounded-full bg-[#EBED7C]/10 animate-float" style={{ animationDelay: "4s" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mb-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#817C61]">Premium Creative Studio</span>
            </motion.div>

            <h1 ref={headlineRef} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display leading-[1.05] tracking-tight overflow-hidden">
              {text.split(" ").map((word, i) => (
                <span key={i} className="inline-block mr-4 sm:mr-6 last:mr-0">
                  {word.split("").map((char, j) => (
                    <span key={j} className="letter inline-block text-gradient" style={{ transform: "translateY(120px)" }}>{char}</span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="hero-subtitle mt-8 text-xl sm:text-2xl lg:text-3xl text-[#F4F4F2] font-light leading-relaxed max-w-2xl opacity-0">
              Premium Landing Pages<br />
              <span className="text-[#817C61]">crafted for brands that want to stand out.</span>
            </p>

            <p className="hero-desc mt-6 text-sm lg:text-base text-[#817C61] max-w-md opacity-0">Modern design. Smooth animations. Performance-first.</p>

            <div className="hero-buttons mt-10 flex items-center gap-4 opacity-0">
              <MagneticButton><a href="#work" className="block px-8 py-3.5 bg-[#EBED7C] text-[#120D06] rounded-full text-sm font-medium tracking-wider uppercase hover:bg-[#CFD065] transition-colors duration-300">View Demos</a></MagneticButton>
              <MagneticButton><a href="#contact" className="block px-8 py-3.5 border border-[#EBED7C]/30 text-[#EBED7C] rounded-full text-sm tracking-wider uppercase hover:bg-[#EBED7C]/10 transition-all duration-300">Contact</a></MagneticButton>
            </div>
          </div>

          <div ref={browserRef} className="flex-1 w-full max-w-lg lg:max-w-none perspective-1000 opacity-0">
            <div className="glass rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#211D03]/80 border-b border-[#353112]/50">
                <div className="w-3 h-3 rounded-full bg-[#505715]" />
                <div className="w-3 h-3 rounded-full bg-[#787E3B]" />
                <div className="w-3 h-3 rounded-full bg-[#353112]" />
                <div className="ml-4 flex-1 max-w-[200px] h-5 rounded-full bg-[#353112]/50" />
              </div>
              <div className="p-6 lg:p-8 bg-gradient-to-br from-[#211D03] to-[#120D06]">
                <div className="space-y-4">
                  <div className="h-4 w-3/4 rounded-full bg-[#353112]/50" />
                  <div className="h-4 w-1/2 rounded-full bg-[#353112]/50" />
                  <div className="mt-6 h-32 rounded-xl bg-gradient-to-br from-[#353112]/30 to-[#505715]/20 border border-[#353112]/30" />
                  <div className="flex gap-3">
                    <div className="flex-1 h-20 rounded-lg bg-[#353112]/30 border border-[#353112]/20" />
                    <div className="flex-1 h-20 rounded-lg bg-[#353112]/30 border border-[#353112]/20" />
                    <div className="flex-1 h-20 rounded-lg bg-[#353112]/30 border border-[#353112]/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#817C61]/50">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="w-[1px] h-6 bg-[#817C61]/30" />
      </motion.div>
    </section>
  );
}