"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const demoItems = [
  { name: "Lumina", category: "Landing Page", gradient: "from-[#353112] to-[#211D03]", accent: "#EBED7C" },
  { name: "Solara", category: "Product Page", gradient: "from-[#333C02] to-[#211D03]", accent: "#CFD065" },
  { name: "Terra", category: "Portfolio", gradient: "from-[#505715] to-[#211D03]", accent: "#787E3B" },
  { name: "Caelum", category: "Business Site", gradient: "from-[#353112] to-[#120D06]", accent: "#EBED7C" },
];

export default function DemoGallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".gallery-item", { y: 60, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.15, ease: "power4.out", scrollTrigger: { trigger: ".gallery-item", start: "top 80%", toggleActions: "play none none reverse" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = e.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const inner = card.querySelector(".card-inner") as HTMLElement;
    if (inner) gsap.to(inner, { rotateX: -y * 6, rotateY: x * 6, duration: 0.8, ease: "power2.out" });
    const glow = card.querySelector(".card-glow") as HTMLElement;
    if (glow) gsap.to(glow, { x: x * 30, y: y * 20, duration: 1, ease: "power2.out" });
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    const card = e.currentTarget as HTMLElement;
    const inner = card.querySelector(".card-inner") as HTMLElement;
    const glow = card.querySelector(".card-glow") as HTMLElement;
    if (inner) gsap.to(inner, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
    if (glow) gsap.to(glow, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
  };

  return (
    <section id="gallery" ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#787E3B]/3 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.25em] text-[#817C61]">Demo Gallery</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-[#F4F4F2] leading-tight">Explore our<br /><span className="text-gradient">showcase.</span></motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {demoItems.map((item) => (
            <div key={item.name} className="gallery-item perspective-1000" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
              <div className="card-inner preserve-3d relative">
                <div className="glass rounded-2xl overflow-hidden border border-[#353112]/50 hover:border-[#EBED7C]/20 transition-all duration-500 group">
                  <div className="card-glow absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(600px circle at 50% 50%, ${item.accent}08, transparent 60%)` }} />
                  <div className={`h-44 lg:h-52 bg-gradient-to-br ${item.gradient} relative overflow-hidden`}>
                    <div className="relative z-10 flex items-center gap-1.5 px-4 py-2.5 bg-[#120D06]/60">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#505715]" /><div className="w-2.5 h-2.5 rounded-full bg-[#787E3B]" /><div className="w-2.5 h-2.5 rounded-full bg-[#353112]" />
                    </div>
                    <div className="relative z-10 p-4 lg:p-5 space-y-3">
                      <div className="h-3 w-2/3 rounded-full bg-[#353112]/40" /><div className="h-3 w-1/3 rounded-full bg-[#353112]/40" />
                      <div className="flex gap-3 mt-3">
                        <div className="flex-1 h-16 rounded-lg bg-gradient-to-br from-white/[0.03] to-[#EBED7C]/5 border border-[#353112]/30" />
                        <div className="flex-1 h-16 rounded-lg bg-gradient-to-br from-white/[0.03] to-[#EBED7C]/5 border border-[#353112]/30" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120D06]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] px-6 py-2.5 rounded-full border border-current backdrop-blur-sm" style={{ color: item.accent }}><ExternalLink className="w-3.5 h-3.5" />View Project</span>
                    </div>
                  </div>
                  <div className="p-6 lg:p-7">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl lg:text-2xl font-display text-[#F4F4F2]">{item.name}</h3>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#817C61]">{item.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}