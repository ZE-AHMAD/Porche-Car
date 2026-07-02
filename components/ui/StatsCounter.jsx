"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StatsCounter({
  value,
  suffix = "",
  decimals = 0,
  label,
  className = "",
  direction = "left",
}) {
  const elRef = useRef(null);
  const valRef = useRef(null);

  useEffect(() => {
    const el = valRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: elRef.current,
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

      gsap.from(elRef.current, {
        x: direction === "left" ? -80 : 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: elRef.current,
          start: "top 85%",
        },
      });
    }, elRef);

    return () => ctx.revert();
  }, [value, suffix, decimals, direction]);

  return (
    <div ref={elRef} className={className}>
      <p
        ref={valRef}
        className="text-5xl font-bold tabular-nums md:text-6xl"
      >
        0{suffix}
      </p>
      {label && <p className="mt-2 text-sm text-zinc-400">{label}</p>}
    </div>
  );
}
