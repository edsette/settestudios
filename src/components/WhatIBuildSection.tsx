"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layout, ShoppingBag, Briefcase, Building2, Sparkles, Zap, Smartphone, MousePointer2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: Layout, label: "Landing Pages" },
  { icon: ShoppingBag, label: "Product Pages" },
  { icon: Briefcase, label: "Portfolio Websites" },
  { icon: Building2, label: "Business Websites" },
  { icon: Sparkles, label: "Interactive Experiences" },
  { icon: Zap, label: "Fast Websites" },
  { icon: Smartphone, label: "Responsive Design" },
  { icon: MousePointer2, label: "Motion Design" },
];

export default function WhatIBuildSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".service-card", { y: 40, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: ".service-card", start: "top 85%", toggleActions: "play none none reverse" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#505715]/3 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.25em] text-[#817C61]">What I Build</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-[#F4F4F2] leading-tight">Every project is<br /><span className="text-gradient">built with care.</span></motion.h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.label} className="service-card group">
                <div className="glass rounded-2xl p-6 lg:p-8 border border-[#353112]/50 hover:border-[#EBED7C]/15 transition-all duration-500 hover:glow-yellow">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#353112]/50 flex items-center justify-center mb-4 group-hover:bg-[#EBED7C]/10 transition-all duration-500">
                    <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#EBED7C]" />
                  </div>
                  <h3 className="text-sm lg:text-base text-[#F4F4F2] font-medium">{service.label}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}