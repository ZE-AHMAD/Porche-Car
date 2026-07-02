"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroVideo({
  videoSrc = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  poster,
  label,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-content", {
        opacity: 0,
        y: -80,
        scale: 0.95,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-scroll", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "top -30%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const video = videoRef.current;
    if (!video) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        if (video.readyState >= 2) {
          video.currentTime = self.progress * video.duration;
        }
      },
    });
    ScrollTrigger.refresh();
    return () => st.kill();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster={poster}
          preload="auto"
          playsInline
          muted
          loop={false}
          onLoadedMetadata={() => setReady(true)}
          onCanPlay={() => setReady(true)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/30 to-[#030303]" />

      <div className="hero-content relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {label && (
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
            {label}
          </p>
        )}
        {title && (
          <h1 className="text-6xl font-bold leading-[0.9] tracking-tight md:text-8xl lg:text-[8rem]">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-6 max-w-lg text-base text-zinc-400 md:text-lg">
            {subtitle}
          </p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {primaryCta && (
              <a
                href={primaryCta.href}
                className="rounded-full bg-red-600 px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-all hover:-translate-y-1 hover:bg-red-500 hover:shadow-xl hover:shadow-red-600/25"
              >
                {primaryCta.label}
              </a>
            )}
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="rounded-full border border-white/15 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-zinc-300 transition-all hover:-translate-y-1 hover:border-white/30 hover:text-white"
              >
                {secondaryCta.label}
              </a>
            )}
          </div>
        )}
      </div>

      <div className="hero-scroll absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[9px] uppercase tracking-[0.4em] text-zinc-600">
          Scroll
        </span>
        <div className="h-10 w-px bg-gradient-to-b from-zinc-500 to-transparent" />
      </div>
    </section>
  );
}
