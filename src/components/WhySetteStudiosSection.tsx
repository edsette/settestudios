"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = ["Premium UI", "Smooth Motion", "Fast Loading", "SEO Ready", "Responsive", "Modern Code", "Pixel Perfect", "Built with Next.js"];

export default function WhySetteStudiosSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 80%", toggleActions: "play none none reverse" } });
      gsap.fromTo(".highlight-item", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".highlight-item", start: "top 85%", toggleActions: "play none none reverse" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-[#EBED7C]/2 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xs uppercase tracking-[0.25em] text-[#817C61]">Why SetteStudios</motion.span>
            <h2 ref={titleRef} className="mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display text-[#F4F4F2] leading-[1.05] tracking-tight">Designed to<br /><span className="text-gradient">impress.</span></h2>
            <p className="mt-6 text-sm lg:text-base text-[#817C61] max-w-md leading-relaxed">Every pixel is intentional. Every interaction feels natural. We build digital experiences that reflect the quality of your brand.</p>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="highlight-item glass rounded-xl p-4 lg:p-5 border border-[#353112]/50 hover:border-[#EBED7C]/15 transition-all duration-500">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#EBED7C]/10 flex items-center justify-center flex-shrink-0"><Check className="w-3.5 h-3.5 text-[#EBED7C]" /></div>
                    <span className="text-sm text-[#F4F4F2]">{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}