"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageLayout from "@/components/PageLayout";
import { IMAGES, MODELS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function ModelsPage() {
  const heroRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".models-hero-bg", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current;
        if (!track) return;
        const cards = track.querySelectorAll(".h-card");
        if (!cards.length) return;

        const lastCard = cards[cards.length - 1];
        const lastCardRight = lastCard.offsetLeft + lastCard.offsetWidth;
        const totalScroll = lastCardRight - window.innerWidth;

        if (totalScroll <= 0) return;

        gsap.to(track, {
          x: -totalScroll,
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: `+=${totalScroll}`,
            pin: true,
            scrub: 1.5,
            id: "horizontal-scroll",
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.width = `${self.progress * 100}%`;
              }
            },
          },
        });

        cards.forEach((card, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            card.querySelector(".h-card-content"),
            { opacity: 0, y: 80, rotationX: dir * 15 },
            {
              opacity: 1,
              y: 0,
              rotationX: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "left 60%",
                end: "left 40%",
                toggleActions: "play none none reverse",
              },
            }
          );

          gsap.fromTo(
            card.querySelector(".h-card-img"),
            { scale: 1.1, filter: "brightness(0.5) blur(4px)" },
            {
              scale: 1,
              filter: "brightness(0.7) blur(0px)",
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "left 70%",
                end: "left 30%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from(".model-card-mobile", {
          y: 60,
          opacity: 0,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mobile-grid",
            start: "top 80%",
          },
        });
      });

      return () => mm.revert();
    }, [heroRef, pinRef, trackRef]);

    return () => ctx.revert();
  }, []);

  const modelImages = [
    { name: "911 Carrera S", img: IMAGES.gallery3 },
    { name: "911 GT3", img: IMAGES.legacy },
    { name: "911 GT3 RS", img: IMAGES.heroPoster },
    { name: "911 Turbo S", img: IMAGES.gallery2 },
  ];

  return (
    <PageLayout footerSubtitle="911 Lineup">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.gallery4}
            alt="Porsche lineup"
            className="models-hero-bg h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/40 to-[#030303]" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
            Porsche 911 — GSAP Horizontal Scroll
          </p>
          <h1 className="text-6xl font-bold leading-[0.9] tracking-tight md:text-8xl">
            The Lineup
          </h1>
          <p className="mt-4 max-w-lg text-zinc-400">
            Scroll down to horizontally browse every 911 variant.
          </p>
        </div>
      </section>

      {/* ─── HORIZONTAL SCROLL ─── */}
      <section
        ref={pinRef}
        className="relative hidden overflow-hidden md:block"
        style={{ height: "100vh" }}
      >
        {/* Progress bar */}
        <div className="absolute left-0 right-0 top-0 z-30 h-1 bg-white/5">
          <div
            ref={progressRef}
            className="h-full w-0 bg-gradient-to-r from-red-600 to-red-400 transition-[width]"
          />
        </div>

        <div ref={trackRef} className="flex h-full">
          {MODELS.map((m, i) => {
            const imgData = modelImages[i];
            return (
              <div
                key={m.name}
                className="h-card relative flex h-full w-screen flex-shrink-0 items-center overflow-hidden"
              >
                <img
                  src={imgData.img}
                  alt={m.name}
                  className="h-card-img absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

                <div className="h-card-content relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500">
                    Porsche {m.name.split(" ").slice(1).join(" ")}
                  </p>
                  <h2 className="mt-4 text-5xl font-bold md:text-7xl lg:text-8xl">
                    {m.name}
                  </h2>
                  <div className="mt-8 flex flex-wrap gap-10">
                    <div>
                      <p className="text-xs text-zinc-500">Power</p>
                      <p className="text-2xl font-bold text-red-500">{m.hp}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Engine</p>
                      <p className="text-2xl font-bold">{m.engine}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">0-60</p>
                      <p className="text-2xl font-bold">{m.zero60}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">From</p>
                      <p className="text-2xl font-bold">{m.price}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-10 rounded-full border border-white/20 bg-white/5 px-8 py-3 text-xs font-bold uppercase tracking-widest backdrop-blur-sm transition-all hover:bg-white hover:text-black"
                  >
                    Configure
                  </button>
                </div>

                <div className="absolute bottom-8 right-8 z-10 text-right">
                  <p className="text-[8px] tracking-[0.4em] text-zinc-600">
                    {String(i + 1).padStart(2, "0")} / {String(MODELS.length).padStart(2, "0")}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mobile fallback */}
      <section className="mobile-grid px-6 py-20 md:hidden">
        <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
          Swipe to view all models
        </p>
        <div className="grid gap-6">
          {MODELS.map((m) => (
            <div
              key={m.name}
              className="model-card-mobile rounded-2xl border border-white/8 bg-white/[0.03] p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500">
                Porsche
              </p>
              <h3 className="mt-2 text-2xl font-bold">{m.name}</h3>
              <div className="mt-6 space-y-2">
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-zinc-500">Power</span>
                  <span className="text-lg font-bold text-red-500">{m.hp}</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-zinc-500">Engine</span>
                  <span className="text-sm font-medium">{m.engine}</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/5 pb-2">
                  <span className="text-xs text-zinc-500">0-60</span>
                  <span className="text-sm font-medium">{m.zero60}</span>
                </div>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-xs text-zinc-500">From</span>
                  <span className="text-base font-bold">{m.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
