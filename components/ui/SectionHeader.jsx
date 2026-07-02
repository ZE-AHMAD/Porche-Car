"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionHeader({
  label,
  title,
  subtitle,
  center = true,
  light = false,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className={`mb-16 ${center ? "text-center" : ""}`}
    >
      {label && (
        <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
          {label}
        </p>
      )}
      <h2
        className={`mt-4 text-4xl font-bold leading-tight md:text-6xl ${
          light ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-lg text-zinc-400">{subtitle}</p>
      )}
    </div>
  );
}
