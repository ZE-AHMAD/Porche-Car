"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxSection({
  image,
  alt = "",
  overlay = true,
  overlayClass = "",
  children,
  className = "",
  height = "h-[80vh]",
  parallaxSpeed = 20,
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".parallax-bg", {
        yPercent: parallaxSpeed,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [parallaxSpeed]);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden ${height} ${className}`}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt={alt}
          className="parallax-bg h-full w-full object-cover"
        />
      </div>
      {overlay && (
        <div
          className={`absolute inset-0 z-[1] ${overlayClass || "bg-gradient-to-r from-[#030303] via-[#030303]/70 to-transparent"}`}
        />
      )}
      <div className="relative z-10 flex h-full items-center px-6 md:px-10">
        <div className="mx-auto w-full max-w-7xl">{children}</div>
      </div>
    </section>
  );
}
