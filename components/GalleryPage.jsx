"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageLayout from "@/components/PageLayout";
import GalleryGrid from "@/components/ui/GalleryGrid";
import { IMAGES } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const COLOR_PALETTE = [
  { name: "Guards Red", hex: "#d5001c" },
  { name: "GT Silver", hex: "#b5b5b5" },
  { name: "Jet Black", hex: "#141414" },
  { name: "Miami Blue", hex: "#0099cc" },
  { name: "Chalk", hex: "#e8e4dc" },
  { name: "Racing Yellow", hex: "#f5c400" },
  { name: "Carrara White", hex: "#f0f0f0" },
  { name: "Lava Orange", hex: "#e35500" },
];

export default function GalleryPage() {
  const pinRef = useRef(null);
  const revealRef = useRef(null);
  const interiorRef = useRef(null);
  const colorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: pinRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
          id: "gallery-pin",
        });

        gsap.from(".pin-stat", {
          opacity: 0,
          y: 60,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      });

      /* ─── CLIP-PATH REVEAL ON ALL IMAGES ─── */
      gsap.utils
        .toArray(revealRef.current?.querySelectorAll(".clip-reveal") || [])
        .forEach((el, i) => {
          gsap.fromTo(
            el,
            {
              clipPath: "circle(0% at 50% 50%)",
              filter: "grayscale(1) blur(6px)",
            },
            {
              clipPath: "circle(75% at 50% 50%)",
              filter: "grayscale(0) blur(0px)",
              duration: 1.5,
              ease: "power3.out",
              delay: i * 0.12,
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });

      /* ─── INTERIOR REVEAL ─── */
      gsap.from(interiorRef.current?.querySelectorAll(".interior-card"), {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: interiorRef.current,
          start: "top 80%",
        },
      });

      /* ─── COLOR ANIMATION ─── */
      gsap.from(colorRef.current?.querySelectorAll(".color-swatch"), {
        scale: 0,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: colorRef.current,
          start: "top 80%",
        },
      });

      /* ─── SPLIT TEXT ─── */
      const words = revealRef.current?.querySelectorAll(".gallery-word");
      if (words) {
        gsap.from(words, {
          y: 60,
          opacity: 0,
          rotationX: -90,
          duration: 0.8,
          stagger: 0.06,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: words[0]?.parentElement,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, [pinRef, revealRef, interiorRef, colorRef]);

    return () => ctx.revert();
  }, []);

  const galleryImages = [
    {
      src: IMAGES.gallery1,
      alt: "White Porsche 911 GT3 on road",
      span: 2,
      caption: "992 GT3 — Precision in Motion",
    },
    {
      src: IMAGES.gallery2,
      alt: "Silver Porsche GT3 parked",
      caption: "GT Silver Metallic",
    },
    {
      src: IMAGES.gallery3,
      alt: "Grey Porsche GT3 indoors",
      caption: "Chalk Grey — Urban Spec",
    },
    {
      src: IMAGES.gallery4,
      alt: "Dark green Porsche GT3",
      span: 2,
      caption: "Forest Green Metallic — Exclusive",
    },
    {
      src: IMAGES.heroPoster,
      alt: "Red Porsche 911 on road",
      caption: "Guards Red — The Icon",
    },
    {
      src: IMAGES.legacy,
      alt: "White Porsche 911",
      span: 2,
      caption: "Aerodynamics in Motion",
    },
    {
      src: IMAGES.performance,
      alt: "Porsche at night",
      caption: "Night Precision — LED Matrix",
    },
  ];

  const interiorImages = [
    { src: IMAGES.gallery3, caption: "Cockpit — Driver Focused" },
    { src: IMAGES.gallery2, caption: "Carbon Fiber Full Bucket Seats" },
    { src: IMAGES.gallery1, caption: "Race-Tex Steering Wheel" },
  ];

  return (
    <PageLayout footerSubtitle="Visual Gallery">
      {/* ─── PINNED HERO ─── */}
      <section
        ref={pinRef}
        className="relative flex min-h-screen items-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.gallery1}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/40 to-[#030303]" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
            GSAP ScrollTrigger Pin
          </p>
          <h1 className="mt-4 text-6xl font-bold leading-[0.9] md:text-8xl lg:text-[8rem]">
            The Art of
            <br />
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">
              Engineering
            </span>
          </h1>
          <div className="mt-16 flex flex-wrap gap-12">
            {[
              { value: "50+", label: "Years of 911" },
              { value: "1M+", label: "Units Sold" },
              { value: "18", label: "Le Mans Wins" },
              { value: "33", label: "Design Awards" },
            ].map((stat) => (
              <div key={stat.label} className="pin-stat">
                <p className="text-4xl font-bold text-red-500 md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXTERIOR GALLERY ─── */}
      <section ref={revealRef} className="px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
              Clip-Path + Blur Reveal — All Images
            </p>
            <h2 className="mt-4 text-4xl font-bold md:text-6xl">
              {"Every curve tells a story".split(" ").map((word, i) => (
                <span key={i} className="gallery-word inline-block mr-[0.25em]">
                  {word}
                </span>
              ))}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-zinc-400">
              Each image reveals with a circular clip-path animation,
              transitioning from grayscale blur to full color — all driven by
              GSAP ScrollTrigger.
            </p>
          </div>

          {/* Featured clip-reveal row */}
          <div className="mb-12 grid gap-6 md:grid-cols-2">
            {[
              {
                src: IMAGES.gallery1,
                alt: "911 GT3 front",
                label: "Front Profile — 992 GT3",
              },
              {
                src: IMAGES.gallery4,
                alt: "911 GT3 rear",
                label: "Rear Wing — Active Aerodynamics",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="clip-reveal group relative h-[55vh] overflow-hidden rounded-2xl"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-lg font-bold text-white">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Full gallery — ALL items get clip-reveal */}
          <GalleryGrid images={galleryImages} itemClass="clip-reveal" />
        </div>
      </section>

      {/* ─── INTERIOR ─── */}
      <section
        ref={interiorRef}
        className="border-t border-white/5 px-6 py-28 md:px-10 md:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
              Interior Craftsmanship
            </p>
            <h2 className="mt-4 text-4xl font-bold md:text-6xl">
              Driver &apos;s sanctuary
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-zinc-400">
              Every surface, every stitch, every control — designed for one
              purpose: driving.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {interiorImages.map((item, i) => (
              <div
                key={i}
                className="interior-card group relative h-[45vh] overflow-hidden rounded-2xl"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="text-sm font-medium text-white">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="grid grid-cols-2 gap-8 border-y border-white/5 py-10 md:grid-cols-4">
              {[
                { label: "Seat Type", value: "Full Bucket" },
                { label: "Material", value: "Race-Tex / Leather" },
                { label: "Steering Wheel", value: "GT3 RS Specific" },
                { label: "Weight Savings", value: "18 kg" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-xs text-zinc-500">{s.label}</p>
                  <p className="mt-1 text-lg font-bold">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── COLOR PALETTE ─── */}
      <section
        ref={colorRef}
        className="border-t border-white/5 px-6 py-28 md:px-10 md:py-36"
      >
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">
            GSAP Scale + Stagger
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-6xl">
            Available Colors
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-zinc-400">
            Each swatch animates in from scale(0) with a &quot;back.out(2)&quot;
            ease — staggered sequentially.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {COLOR_PALETTE.map((c) => (
              <div key={c.hex} className="color-swatch text-center">
                <div
                  className="mx-auto h-16 w-16 rounded-full border-2 border-white/10 shadow-lg transition-transform hover:scale-110"
                  style={{ backgroundColor: c.hex }}
                />
                <p className="mt-2 text-xs font-medium text-zinc-400">
                  {c.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
