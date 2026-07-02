"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageLayout from "@/components/PageLayout";
import HeroVideo from "@/components/ui/HeroVideo";
import SectionHeader from "@/components/ui/SectionHeader";
import SpecCard from "@/components/ui/SpecCard";
import StatsCounter from "@/components/ui/StatsCounter";
import ParallaxSection from "@/components/ui/ParallaxSection";
import { IMAGES, SPECS, PERFORMANCE_STATS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const GENERATIONS = [
  { gen: "Original", years: "1964-1989", note: "The one that started it all" },
  { gen: "964", years: "1989-1994", note: "Modernized chassis + turbo" },
  { gen: "993", years: "1994-1998", note: "Last air-cooled — collector's dream" },
  { gen: "996", years: "1999-2005", note: "First water-cooled, controversial headlights" },
  { gen: "997", years: "2005-2012", note: "Return to form — GT3 introduced" },
  { gen: "991", years: "2012-2019", note: "Wider, faster, PDK revolution" },
  { gen: "992", years: "2019-Present", note: "Current gen — peak 911" },
];

const AWARDS = [
  { year: "2023", award: "World Performance Car of the Year" },
  { year: "2022", award: "Motor1.com Number 1 Rated Vehicle" },
  { year: "2021", award: "Car & Driver 10Best (22nd year)" },
  { year: "2020", award: "Top Gear — Sports Car of the Year" },
];

const QUOTES = [
  { text: "The 911 GT3 RS is the most extreme, focused, and thrilling 911 yet.", source: "Top Gear" },
  { text: "A masterpiece of engineering that rewards skill and dedication.", source: "Car & Driver" },
  { text: "This is what happens when engineers are given no limits.", source: "Evo Magazine" },
  { text: "The GT3 RS doesn't just lap the ring — it conquers it.", source: "Motor Trend" },
];

export default function HomePage() {
  const takeoverRef = useRef(null);
  const takeoverImgRef = useRef(null);
  const takeoverTextRef = useRef(null);
  const takeoverOverlayRef = useRef(null);
  const takeoverContentRef = useRef(null);
  const specsRef = useRef(null);
  const timelineRef = useRef(null);
  const awardsRef = useRef(null);
  const quotesRef = useRef(null);
  const statsRef = useRef(null);

  const initTakeover = useCallback(() => {
    const img = takeoverImgRef.current;
    const text = takeoverTextRef.current;
    const overlay = takeoverOverlayRef.current;
    const content = takeoverContentRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: takeoverRef.current,
        start: "top 10%",
        end: "+=150%",
        pin: true,
        scrub: 1.5,
        id: "takeover",
        invalidateOnRefresh: true,
      },
    });

    tl.to(text, { opacity: 0, x: -100, filter: "blur(10px)", ease: "power2.in" }, 0);

    tl.fromTo(img,
      { scale: 1, borderRadius: "16px", filter: "brightness(0.7) saturate(0.8)" },
      { scale: 1.8, borderRadius: "0px", filter: "brightness(1) saturate(1.2)", ease: "power3.inOut" },
      0.15
    );

    tl.to(overlay, { opacity: 0.4, ease: "power2.out" }, 0);

    tl.fromTo(content,
      { opacity: 0, y: 60, filter: "blur(20px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", ease: "power3.out" },
      0.7
    );

    tl.from(".takeover-stat", { opacity: 0, y: 40, stagger: 0.15, ease: "back.out(1.7)" }, 0.85);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        initTakeover();
        return () => ScrollTrigger.getById("takeover")?.kill();
      });
      mm.add("(max-width: 767px)", () => {
        gsap.from(takeoverTextRef.current, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: takeoverRef.current, start: "top 80%" } });
      });

      gsap.from(".spec-card", {
        y: 60, opacity: 0, duration: 0.8, stagger: { each: 0.1, from: "start", ease: "power3.out" },
        scrollTrigger: { trigger: specsRef.current, start: "top 80%" },
      });

      /* ─── TIMELINE STAGGER ─── */
      gsap.from(timelineRef.current?.querySelectorAll(".gen-item"), {
        x: -60, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: timelineRef.current, start: "top 80%" },
      });

      /* ─── AWARDS COUNTER ─── */
      gsap.from(awardsRef.current?.querySelectorAll(".award-item"), {
        y: 40, opacity: 0, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: awardsRef.current, start: "top 80%" },
      });

      /* ─── QUOTES ─── */
      gsap.from(quotesRef.current?.querySelectorAll(".quote-item"), {
        y: 30, opacity: 0, stagger: 0.2, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: quotesRef.current, start: "top 80%" },
      });

      /* ─── STATS ELASTIC ─── */
      gsap.from(statsRef.current?.querySelectorAll(".stat-item"), {
        opacity: 0, scale: 0.6, rotation: -15, duration: 1.2, stagger: 0.15, ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: statsRef.current, start: "top 80%" },
      });
    }, [takeoverRef, specsRef, timelineRef, awardsRef, quotesRef, statsRef]);

    return () => ctx.revert();
  }, [initTakeover]);

  return (
    <PageLayout footerSubtitle="911 GT3 RS Experience">
      <HeroVideo
        videoSrc="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
        poster={IMAGES.heroPoster}
        label="Porsche 911 GT3 RS"
        title={
          <>
            Engineered
            <br />
            <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">to Dominate</span>
          </>
        }
        subtitle="Scroll to experience the pinnacle of automotive engineering. Every detail. Every curve. Every revolution."
        primaryCta={{ label: "Explore", href: "#legacy" }}
        secondaryCta={{ label: "Models", href: "/models" }}
      />

      {/* ─── FULL-SCREEN TAKEOVER ─── */}
      <section id="legacy" ref={takeoverRef} className="relative overflow-hidden" style={{ minHeight: "100vh" }}>
        <div className="container relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:px-10">
          <div ref={takeoverTextRef}>
            <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">Full-Screen Takeover</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
              Born on the track.
              <br /><span className="text-zinc-400">Engineered for the road.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-zinc-400">
              For over two decades, the 911 GT3 has defined what a sports car can be.
              Every generation pushes the boundary — blending race-proven DNA with everyday usability.
              The 992 GT3 RS is the most track-focused 911 ever created for the street.
            </p>
            <div className="mt-8 flex items-center gap-10">
              <div><p className="text-3xl font-bold text-red-500">25+</p><p className="text-xs text-zinc-500">Years of GT Heritage</p></div>
              <div><p className="text-3xl font-bold text-red-500">7</p><p className="text-xs text-zinc-500">Generations</p></div>
            </div>
          </div>
          <div className="relative h-[60vh] overflow-hidden rounded-2xl md:h-[70vh]">
            <img ref={takeoverImgRef} src={IMAGES.legacy} alt="Porsche 911 GT3" className="h-full w-full object-cover" style={{ borderRadius: "16px" }} />
            <div ref={takeoverOverlayRef} className="absolute inset-0 bg-gradient-to-t from-[#030303] to-transparent opacity-0" />
          </div>
        </div>
        <div ref={takeoverContentRef} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0">
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">Seven Generations</p>
            <h2 className="mt-4 text-5xl font-bold leading-tight md:text-7xl">
              Legacy of<br />
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent">Excellence</span>
            </h2>
            <div className="mt-12 flex justify-center gap-12">
              {[{ label: "Track Wins", value: "200+" }, { label: "Countries", value: "120+" }, { label: "Enthusiasts", value: "1M+" }].map((s) => (
                <div key={s.label} className="takeover-stat text-center">
                  <p className="text-3xl font-bold text-red-500">{s.value}</p>
                  <p className="mt-1 text-xs text-zinc-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SPECS ─── */}
      <section ref={specsRef} className="px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeader label="Technical" title="Precision in numbers" subtitle="Every metric is a statement of intent." />
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPECS.map((s) => (
              <SpecCard key={s.label} label={s.label} value={s.value} suffix={s.suffix} decimals={s.decimals} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── PERFORMANCE STATS ─── */}
      <ParallaxSection image={IMAGES.performance} alt="Porsche in motion" height="h-[80vh] min-h-[600px]">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-red-500">GSAP Elastic Ease</p>
          <h2 className="mt-4 text-4xl font-bold md:text-6xl">Uncompromising</h2>
        </div>
        <div ref={statsRef} className="mt-8 flex flex-wrap gap-8 md:gap-16">
          {PERFORMANCE_STATS.map((stat) => (
            <div key={stat.label} className="stat-item">
              <StatsCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} label={stat.label} />
            </div>
          ))}
        </div>
      </ParallaxSection>

      {/* ─── 911 GENERATIONS TIMELINE ─── */}
      <section ref={timelineRef} className="px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeader label="Heritage" title="Seven decades of icon" subtitle="Each generation brought something new. Each one is a legend." />
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-red-600 via-red-600/30 to-transparent md:left-1/2 md:-translate-x-px" />
            {GENERATIONS.map((g, i) => (
              <div key={g.gen} className={`gen-item relative flex items-start gap-6 pb-14 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="absolute left-4 mt-1.5 h-3 w-3 rounded-full border-2 border-red-500 bg-[#030303] md:left-1/2 md:-translate-x-1/2" />
                <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <p className="text-lg font-bold text-red-500">{g.gen}</p>
                  <p className="text-sm text-zinc-500">{g.years}</p>
                  <p className="mt-1 text-sm text-zinc-400">{g.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AWARDS ─── */}
      <section ref={awardsRef} className="border-t border-white/5 px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeader label="Recognition" title="Awarded excellence" subtitle="The 911 GT3 has been recognized globally for its engineering." />
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {AWARDS.map((a) => (
              <div key={a.year + a.award} className="award-item flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-6">
                <p className="text-3xl font-bold text-red-500">{a.year}</p>
                <p className="text-sm text-zinc-300">{a.award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MEDIA QUOTES ─── */}
      <section ref={quotesRef} className="border-t border-white/5 px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <SectionHeader label="Press" title="What they say" center />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {QUOTES.map((q) => (
              <div key={q.source} className="quote-item rounded-2xl border border-white/5 bg-white/[0.02] p-8">
                <p className="text-lg leading-relaxed text-zinc-300">&ldquo;{q.text}&rdquo;</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-500">— {q.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
