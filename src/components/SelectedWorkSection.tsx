"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { name: "Aether", category: "Luxury Brand", description: "A premium landing page for a high-end fragrance brand.", gradient: "from-[#353112] to-[#211D03]" },
  { name: "Verdant", category: "SaaS Platform", description: "Modern product page with seamless user experience.", gradient: "from-[#333C02] to-[#211D03]" },
  { name: "Noir", category: "Portfolio", description: "Minimalist portfolio for a fashion photographer.", gradient: "from-[#505715] to-[#211D03]" },
];

export default function SelectedWorkSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 80%", toggleActions: "play none none reverse" } });
      gsap.fromTo(".work-card", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power4.out", scrollTrigger: { trigger: ".work-card", start: "top 85%", toggleActions: "play none none reverse" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-[#EBED7C]/2 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.25em] text-[#817C61]">Selected Work</motion.span>
          <h2 ref={titleRef} className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-[#F4F4F2] leading-tight">
            Projects we've<br /><span className="text-gradient">crafted.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <div key={project.name} className="work-card group perspective-1000">
              <div className="relative preserve-3d transition-all duration-500 group-hover:scale-[1.02]">
                <div className="glass rounded-2xl overflow-hidden border border-[#353112]/50 group-hover:border-[#EBED7C]/20 transition-all duration-500">
                  <div className={`h-48 lg:h-56 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-4 glass-light rounded-lg overflow-hidden">
                      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#120D06]/50">
                        <div className="w-2 h-2 rounded-full bg-[#505715]" /><div className="w-2 h-2 rounded-full bg-[#787E3B]" /><div className="w-2 h-2 rounded-full bg-[#353112]" />
                      </div>
                      <div className="p-3 space-y-2">
                        <div className="h-2 w-3/4 rounded-full bg-[#353112]/50" /><div className="h-2 w-1/2 rounded-full bg-[#353112]/50" /><div className="mt-2 h-12 rounded-md bg-gradient-to-br from-[#EBED7C]/5 to-[#505715]/10" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120D06]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-6 lg:p-8">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl lg:text-2xl font-display text-[#F4F4F2]">{project.name}</h3>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#EBED7C]">{project.category}</span>
                    </div>
                    <p className="text-sm text-[#817C61] mb-6">{project.description}</p>
                    <MagneticButton><a href="#" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EBED7C] group/link">Preview<span className="w-5 h-[1px] bg-[#EBED7C] group-hover/link:w-8 transition-all duration-300" /></a></MagneticButton>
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