"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface ScrollSequenceProps {
  bg: string;
  children?: ReactNode;
  count: number;
  height: string;
  label: string;
  poster: string;
  prefix: string;
}

// A pinned canvas that scrubs through a numbered WebP frame sequence as the section scrolls.
export function ScrollSequence({ bg, children, count, height, label, poster, prefix }: ScrollSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;
    const frames: HTMLImageElement[] = [];
    let current = 0;
    let started = false;

    const draw = (index: number) => {
      const img = frames[index];
      if (!img || !img.complete || !img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr)) canvas.width = Math.round(w * dpr);
      if (canvas.height !== Math.round(h * dpr)) canvas.height = Math.round(h * dpr);
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
    };

    // Start loading only when the section gets close, so the hero gets the bandwidth first.
    const load = () => {
      if (started) return;
      started = true;
      for (let i = 1; i <= count; i++) {
        const img = new Image();
        img.decoding = "async";
        img.addEventListener("load", () => {
          if (i - 1 === current) draw(current);
        });
        img.src = `${prefix}${String(i).padStart(3, "0")}.webp`;
        frames.push(img);
      }
    };

    const near = ScrollTrigger.create({ onEnter: load, start: "top 250%", trigger: section });
    const scrub = ScrollTrigger.create({
      end: "bottom bottom",
      onUpdate: (self) => {
        const index = Math.min(count - 1, Math.round(self.progress * (count - 1)));
        if (index !== current) {
          current = index;
          requestAnimationFrame(() => draw(index));
        }
      },
      scrub: 0.3,
      start: "top top",
      trigger: section,
    });
    const onResize = () => draw(current);
    window.addEventListener("resize", onResize);
    return () => {
      near.kill();
      scrub.kill();
      window.removeEventListener("resize", onResize);
    };
  }, [bg, count, prefix]);

  return (
    <section ref={sectionRef} className="relative" style={{ background: bg, height }} aria-label={label}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <img src={poster} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" role="img" aria-label={label} />
        {children}
      </div>
    </section>
  );
}
