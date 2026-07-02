"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        gsap.to(progress, { scaleX: self.progress, duration: 0.1, ease: "none" });
      },
    });
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-[9997]">
      <div ref={progressRef} className="h-full bg-gradient-to-r from-[#EBED7C] to-[#787E3B] origin-left" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}