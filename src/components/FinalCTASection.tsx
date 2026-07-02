"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 75%", toggleActions: "play none none reverse" } });
      gsap.fromTo(".cta-buttons", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: "power3.out", scrollTrigger: { trigger: ".cta-buttons", start: "top 80%", toggleActions: "play none none reverse" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#EBED7C]/3 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#505715]/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-[15%] w-2 h-2 rounded-full bg-[#EBED7C]/20 animate-float" />
      <div className="absolute bottom-1/3 left-[10%] w-1.5 h-1.5 rounded-full bg-[#787E3B]/30 animate-float" style={{ animationDelay: "3s" }} />

      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-8">
          <span className="text-xs uppercase tracking-[0.25em] text-[#817C61]">{"Let's Work Together"}</span>
        </motion.div>

        <h2 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display text-[#F4F4F2] leading-[1.1] tracking-tight">
          Need a landing page<br /><span className="text-gradient">that people actually remember?</span>
        </h2>

        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-8 text-base lg:text-lg text-[#817C61] max-w-lg mx-auto leading-relaxed">
          No forms. No pricing. No fluff.<br />{"Just great work. Let's build something memorable."}
        </motion.p>

        <div className="cta-buttons mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="block px-10 py-4 bg-[#EBED7C] text-[#120D06] rounded-full text-sm font-medium tracking-wider uppercase hover:bg-[#CFD065] transition-colors duration-300">
              {"Let's Build Yours"}
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href="#work" className="block px-10 py-4 border border-[#EBED7C]/30 text-[#EBED7C] rounded-full text-sm tracking-wider uppercase hover:bg-[#EBED7C]/10 transition-all duration-300">View Demos</a>
          </MagneticButton>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.6 }} className="mt-16 flex items-center justify-center gap-8">
          <a href="mailto:hello@settestudios.com" className="text-sm text-[#817C61] hover:text-[#EBED7C] transition-colors duration-300 tracking-wider">hello@settestudios.com</a>
          <span className="text-[#353112]">/</span>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-sm text-[#817C61] hover:text-[#EBED7C] transition-colors duration-300 tracking-wider">WhatsApp</a>
        </motion.div>
      </div>
    </section>
  );
}