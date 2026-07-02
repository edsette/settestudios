"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MouseFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
      gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 1, ease: "power3.out" });
    };

    const onHover = () => {
      gsap.to(cursor, { scale: 2, opacity: 0.5, duration: 0.3 });
      gsap.to(follower, { scale: 2, opacity: 0.15, duration: 0.3 });
    };

    const onHoverOut = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
      gsap.to(follower, { scale: 1, opacity: 0.2, duration: 0.3 });
    };

    document.addEventListener("mousemove", moveCursor);

    const interactiveElements = document.querySelectorAll("a, button, [data-hoverable], input, textarea");
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onHover);
      el.addEventListener("mouseleave", onHoverOut);
    });

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onHover);
        el.removeEventListener("mouseleave", onHoverOut);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="fixed top-0 left-0 pointer-events-none z-[9999] w-2 h-2 rounded-full bg-[#EBED7C] -translate-x-1/2 -translate-y-1/2 hidden md:block" style={{ mixBlendMode: "difference" }} />
      <div ref={followerRef} className="fixed top-0 left-0 pointer-events-none z-[9998] w-8 h-8 rounded-full bg-[#EBED7C] -translate-x-1/2 -translate-y-1/2 hidden md:block" style={{ opacity: 0.2 }} />
    </>
  );
}