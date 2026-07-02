"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: "01", label: "Discovery", desc: "Understanding your vision, goals, and brand identity." },
  { number: "02", label: "Design", desc: "Crafting pixel-perfect interfaces with premium aesthetics." },
  { number: "03", label: "Development", desc: "Building with clean, performant, modern code." },
  { number: "04", label: "Motion", desc: "Adding smooth, cinematic animations and transitions." },
  { number: "05", label: "Launch", desc: "Deploying and optimizing for peak performance." },
];

export default function DesignProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const line = timelineRef.current?.querySelector(".timeline-line");
      if (line) {
        gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power4.out", scrollTrigger: { trigger: timelineRef.current, start: "top 70%", toggleActions: "play none none reverse" } });
      }
      gsap.fromTo(".process-step", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power4.out", scrollTrigger: { trigger: ".process-step", start: "top 80%", toggleActions: "play none none reverse" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#EBED7C]/2 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-24 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.25em] text-[#817C61]">Design Process</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-display text-[#F4F4F2] leading-tight">How we bring your<br /><span className="text-gradient">vision to life.</span></motion.h2>
        </div>
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          <div className="absolute top-6 left-0 right-0 h-[1px] bg-[#353112]/50 overflow-hidden hidden lg:block">
            <div className="timeline-line h-full bg-gradient-to-r from-[#EBED7C] via-[#CFD065] to-[#787E3B] origin-left" style={{ transform: "scaleX(0)" }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div key={step.label} className="process-step relative">
                <div className="flex lg:flex-col items-center lg:items-center gap-4 lg:gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[#EBED7C]/80 ring-4 ring-[#120D06] relative z-10" />
                    <span className="hidden lg:block absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-mono text-[#EBED7C]">{step.number}</span>
                  </div>
                  <div className="lg:text-center">
                    <h3 className="text-lg lg:text-xl font-display text-[#F4F4F2] mb-2">{step.label}</h3>
                    <p className="text-xs lg:text-sm text-[#817C61] leading-relaxed max-w-[200px] lg:mx-auto">{step.desc}</p>
                  </div>
                </div>
                {i < steps.length - 1 && <div className="lg:hidden w-[1px] h-8 bg-gradient-to-b from-[#EBED7C]/30 to-transparent ml-[5px] my-2" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}