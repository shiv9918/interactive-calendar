"use client";

import { useEffect, useRef, useState } from "react";

// Maps month index (0-11) to a seasonal Unsplash image
const SEASON_IMAGES: Record<number, { url: string; alt: string }> = {
  0:  { url: "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1200&q=85", alt: "January winter" },
  1:  { url: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200&q=85", alt: "February snow" },
  2:  { url: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&q=85", alt: "March spring" },
  3:  { url: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=1200&q=85", alt: "April cherry blossoms" },
  4:  { url: "https://images.unsplash.com/photo-1445964047600-cdbdb873673d?w=1200&q=85", alt: "May flowers" },
  5:  { url: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1200&q=85", alt: "June summer" },
  6:  { url: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&q=85", alt: "July ocean" },
  7:  { url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=85", alt: "August golden fields" },
  8:  { url: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&q=85", alt: "September autumn leaves" },
  9:  { url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=85", alt: "October forest" },
  10: { url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=85", alt: "November cozy" },
  11: { url: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1200&q=85", alt: "December winter" },
};

const FALLBACK_COLORS: Record<number, string> = {
  0: "rgb(99,102,241)",  1: "rgb(139,92,246)",  2: "rgb(16,185,129)",
  3: "rgb(244,114,182)", 4: "rgb(234,179,8)",   5: "rgb(249,115,22)",
  6: "rgb(14,165,233)",  7: "rgb(239,68,68)",   8: "rgb(245,158,11)",
  9: "rgb(168,85,247)",  10: "rgb(236,72,153)", 11: "rgb(99,102,241)",
};

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

interface ImageSectionProps {
  month: number;
  onThemeColor?: (rgb: string) => void;
}

export default function ImageSection({ month, onThemeColor }: ImageSectionProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const image = SEASON_IMAGES[month] ?? SEASON_IMAGES[0];
  const fallbackColor = FALLBACK_COLORS[month];
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  // If image is already in cache it fires onLoad before React attaches the handler.
  // Reset loaded, then on the next tick check if img is already .complete (cached).
  useEffect(() => {
    setLoaded(false);
    // Use a microtask so the img src has been set before we read .complete
    const raf = requestAnimationFrame(() => {
      if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
        setLoaded(true);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [month]);

  useEffect(() => {
    const applyFallback = () => onThemeColor?.(fallbackColor);
    const extractColor = async () => {
      try {
        const { default: ColorThief } = await import("colorthief");
        const ct = new ColorThief();
        const img = imgRef.current;
        if (!img || !img.complete) { applyFallback(); return; }
        const [r, g, b] = ct.getColor(img);
        onThemeColor?.(`rgb(${r},${g},${b})`);
      } catch {
        applyFallback();
      }
    };
    const timer = setTimeout(extractColor, 300);
    return () => clearTimeout(timer);
  }, [month, fallbackColor, onThemeColor]);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: "21/9", maxHeight: "22vh" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ken Burns hero image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={image.url}
        alt={image.alt}
        crossOrigin="anonymous"
        className={`w-full h-full object-cover transition-opacity duration-700 anim-ken-burns ${loaded ? "opacity-100" : "opacity-0"}`}
        style={{ display: "block" }}
        onLoad={() => {
          setLoaded(true);
          const evt = new Event("imageloaded");
          imgRef.current?.dispatchEvent(evt);
        }}
      />

      {/* Base gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/65 z-10 pointer-events-none" />

      {/* Shimmer sweep on hover */}
      <div
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-500"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        <div className="anim-shimmer-bg w-full h-full" />
      </div>

      {/* Bottom text — month label + animated underline */}
      <div className="absolute bottom-3 left-5 z-30 anim-fade-up" key={month}>
        <p className="text-white/95 text-xs font-bold tracking-[0.25em] uppercase drop-shadow-md">
          {MONTH_NAMES[month]}
        </p>
        <div
          className="mt-0.5 h-[2px] rounded-full anim-gradient-shift"
          style={{
            width: hovered ? "100%" : "28px",
            background: `linear-gradient(90deg, ${fallbackColor}, #fff, ${fallbackColor})`,
            transition: "width 0.4s cubic-bezier(.22,1,.36,1)",
          }}
        />
      </div>

      {/* Skeleton shimmer while image loads */}
      {!loaded && (
        <div className="absolute inset-0 z-40 bg-gray-200">
          <div className="anim-shimmer-bg w-full h-full opacity-60" />
        </div>
      )}
    </div>
  );
}
