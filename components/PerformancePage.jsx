"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/ui/SectionHeader";
import ParallaxSection from "@/components/ui/ParallaxSection";
import { IMAGES, PERFORMANCE_STATS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const EASE_DEMOS = [
  { name: "Power4 Out", ease: "power4.out" },
  { name: "Back Out (1.7)", ease: "back.out(1.7)" },
  { name: "Elastic Out", ease: "elastic.out(1, 0.4)" },
  { name: "Bounce Out", ease: "bounce.out" },
  { name: "Expo Scale In", ease: "expo.scaleIn" },
  { name: "SlowMo", ease: "none" },
];

export default function PerformancePage() {
  const pinRef = useRef(null);
  const keyframeRef = useRef(null);
  const easeDemoRef = useRef(null);
  const barsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        /* ─── PINNED TIMELINE WITH CUSTOM EASING ─── */
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "+=250%",
            pin: true,
            scrub: 1.5,
            id: "perf-pin",
          },
          defaults: { duration: 0.8 },
        });

        tl.from(".perf-1", { opacity: 0, y: 80, ease: "power4.out" })
          .from(".perf-2", { opacity: 0, y: 80, ease: "back.out(2)" })
          .from(".perf-3", { opacity: 0, y: 80, ease: "elastic.out(1, 0.4)" })
          .from(".perf-cta", { opacity: 0, y: 60, ease: "bounce.out" });

        /* ─── KEYFRAME ANIMATION ─── */
        gsap.to(".keyframe-dot", {
          keyframes: [
            { x: 200, y: -50, scale: 1.5, duration: 1, ease: "power2.out" },
            { x: 400, y: 50, scale: 0.8, duration: 1, ease: "sine.inOut" },
            { x: 600, y: 0, scale: 1.2, duration: 1, ease: "bounce.out" },
            { x: 600, y: -60, scale: 1, duration: 0.5, ease: "back.out(2)" },
            { x: 400, y: 0, scale: 0.9, duration: 1, ease: "power3.inOut" },
            { x: 0, y: 0, scale: 1, duration: 1.5, ease: "elastic.out(1, 0.3)" },
          ],
          repeat: -1,
          scrollTrigger: {
            trigger: keyframeRef.current,
            start: "top 80%",
          },
        });
      });

      /* ─── PROGRESS BARS ─── */
      const bars = barsRef.current?.querySelectorAll(".bar-track");
      if (bars) {
        bars.forEach((bar) => {
          const fill = bar.querySelector(".bar-fill");
          const width = fill.dataset.width;
          gsap.fromTo(
            fill,
            { width: "0%" },
            {
              width,
              duration: 1.5,
              ease: "power3.out",
              scrollTrigger: {
                trigger: bar,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }

      /* ─── EASE DEMONSTRATION ─── */
      gsap.utils.toArray(easeDemoRef.current?.querySelectorAll(".ease-bar") || []).forEach((bar, i) => {
        const inner = bar.querySelector(".ease-fill");
        const ease = EASE_DEMOS[i].ease;
        gsap.fromTo(
          inner,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 2,
            ease,
            scrollTrigger: {
              trigger: bar,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, [pinRef, keyframeRef, easeDemoRef, barsRef]);

    return () => ctx.revert();
  }, []);

  const powerData = [
    { label: "Power Density", value: "130 HP/L", pct: "92%" },
    { label: "Rev Limit", value: "9,000 RPM", pct: "88%" },
    { label: "Downforce", value: "860 kg", pct: "78%" },
    { label: "Aerodynamic Efficiency", value: "1.64 Cd", pct: "95%" },
  ];

  return (
    <PageLayout footerSubtitle="Performance Data">
      {/* Hero */}
      <ParallaxSection
        image={IMAGES.performance}
        alt="Porsche performance"
        height="h-screen"
        overlayClass="bg-gradient-to-b from-black/60 via-black/30 to-[#030303]"
        parallaxSpeed={25}
      >
        <div className="flex h-full flex-col justify-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
            GSAP Timeline + Keyframes
          </p>
          <h1 className="mt-4 text-6xl font-bold leading-[0.9] md:text-8xl lg:text-[8rem]">
            Engineering
            <br />
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">
              at the limit
            </span>
          </h1>
        </div>
      </ParallaxSection>

      {/* ─── PINNED TIMELINE ─── */}
      <section ref={pinRef} className="relative">
        <div className="flex min-h-screen items-center px-6 md:px-10">
          <div className="mx-auto w-full max-w-7xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
              Timeline — Different Ease Per Stat
            </p>
            <h2 className="mt-4 text-4xl font-bold md:text-6xl">
              Stats that matter
            </h2>
            <p className="mt-2 text-zinc-400">
              Each stat uses a different GSAP easing function.
            </p>

            <div className="mt-16 space-y-12">
              <div className="perf-1 flex items-baseline gap-6 border-b border-white/5 pb-6">
                <span className="text-6xl font-bold tabular-nums text-red-500 md:text-7xl">
                  1.16g
                </span>
                <span className="text-lg text-zinc-400">Lateral Grip — power4.out</span>
              </div>
              <div className="perf-2 flex items-baseline gap-6 border-b border-white/5 pb-6">
                <span className="text-6xl font-bold tabular-nums text-red-500 md:text-7xl">
                  6:44.21
                </span>
                <span className="text-lg text-zinc-400">Nürburgring — back.out(2)</span>
              </div>
              <div className="perf-3 flex items-baseline gap-6 border-b border-white/5 pb-6">
                <span className="text-6xl font-bold tabular-nums text-red-500 md:text-7xl">
                  96 ft
                </span>
                <span className="text-lg text-zinc-400">Braking 60-0 — elastic.out</span>
              </div>
            </div>

            <div className="perf-cta mt-12">
              <a
                href="/models"
                className="inline-block rounded-full bg-red-600 px-10 py-3.5 text-xs font-bold uppercase tracking-widest transition-all hover:-translate-y-1 hover:bg-red-500 hover:shadow-xl hover:shadow-red-600/25"
              >
                Explore Models — bounce.out
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── KEYFRAME ANIMATION ─── */}
      <section ref={keyframeRef} className="px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl text-center">
          <SectionHeader
            label="GSAP Keyframes"
            title="Multi-step animation path"
            subtitle="A dot animates through 6 keyframe steps — repeat infinite."
            center
          />

          <div className="relative mx-auto mt-20 h-40 max-w-2xl overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02]">
            <div className="keyframe-dot absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
          </div>

          <p className="mt-4 text-xs text-zinc-600">
            The dot follows a 6-step keyframe path: x → y → scale → bounce → elastic return
          </p>
        </div>
      </section>

      {/* ─── CUSTOM EASE DEMONSTRATION ─── */}
      <section ref={easeDemoRef} className="border-t border-white/5 px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="GSAP Ease Visualizer"
            title="Every animation has a soul"
            subtitle="Same animation, different easing functions. Watch the difference."
            center
          />
          <div className="mx-auto mt-16 max-w-3xl space-y-5">
            {EASE_DEMOS.map((e) => (
              <div key={e.name} className="ease-bar">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-400">{e.name}</span>
                  <span className="text-[10px] text-zinc-600">{e.ease}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="ease-fill h-full rounded-full bg-gradient-to-r from-red-600 to-red-400"
                    style={{ transformOrigin: "left center", transform: "scaleX(0)" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROGRESS BARS ─── */}
      <section ref={barsRef} className="px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="Engineering"
            title="Scroll-triggered progress"
            subtitle="gsap.fromTo with custom widths."
            center
          />

          <div className="mx-auto mt-16 max-w-3xl space-y-8">
            {powerData.map((item) => (
              <div key={item.label} className="bar-track space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-300">{item.label}</span>
                  <span className="text-sm text-zinc-500">{item.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="bar-fill h-full rounded-full bg-gradient-to-r from-red-600 to-red-400"
                    data-width={item.pct}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
