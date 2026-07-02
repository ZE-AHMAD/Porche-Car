"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GalleryGrid({ images, itemClass = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = ref.current.querySelectorAll(".gallery-grid-item");
      gsap.from(items, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  if (!images || images.length === 0) return null;

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-3">
      {images.map((img, i) => (
        <div
          key={i}
          className={`gallery-grid-item relative overflow-hidden rounded-2xl ${
            img.span ? `md:col-span-${img.span}` : ""
          } ${itemClass}`}
          style={{ height: img.height || "50vh" }}
        >
          <img
            src={img.src}
            alt={img.alt || ""}
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
          {img.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <p className="text-sm font-medium text-white">{img.caption}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
