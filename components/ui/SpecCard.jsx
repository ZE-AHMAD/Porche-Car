"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SpecCard({ label, value, suffix, decimals = 0 }) {
  const cardRef = useRef(null);
  const valueRef = useRef(null);

  useEffect(() => {
    const el = valueRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
        onUpdate: () => {
          const formatted =
            decimals > 0
              ? obj.val.toFixed(decimals)
              : Math.round(obj.val).toLocaleString();
          el.textContent = formatted + suffix;
        },
      });
    }, cardRef);

    return () => ctx.revert();
  }, [value, suffix, decimals]);

  return (
    <div
      ref={cardRef}
      className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-7 backdrop-blur-sm transition-all hover:border-red-900/40 hover:bg-white/[0.06]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 to-red-600/0 opacity-0 transition-opacity duration-500 group-hover:from-red-600/5 group-hover:to-red-600/0 group-hover:opacity-100" />
      <p className="relative text-[10px] uppercase tracking-widest text-zinc-500">
        {label}
      </p>
      <p
        ref={valueRef}
        className="relative mt-3 text-3xl font-bold tabular-nums"
      >
        0{suffix}
      </p>
    </div>
  );
}
