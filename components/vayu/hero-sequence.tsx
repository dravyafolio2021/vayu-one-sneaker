"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { PERKS, VAYU } from "@/lib/vayu/content";

import { CroNote } from "./cro";

gsap.registerPlugin(ScrollTrigger);

const BEATS = [
  { from: 0, to: 0.22 },
  { from: 0.26, to: 0.5 },
  { from: 0.54, to: 0.76 },
  { from: 0.8, to: 1.01 },
];

export function HeroSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = (index: number) => {
      const img = framesRef.current[index];
      if (!img || !img.complete || !img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      // Cover on wide screens, contain with a little bleed on portrait phones.
      const portrait = h > w;
      const scale = portrait
        ? Math.max((w * 1.35) / img.naturalWidth, (h * 0.42) / img.naturalHeight)
        : Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale * dpr;
      const dh = img.naturalHeight * scale * dpr;
      ctx.fillStyle = "#cdc7bd";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2 - (portrait ? h * 0.06 * dpr : 0), dw, dh);
    };

    // Load frame 1 first, then the rest in order so scrubbing fills in smoothly.
    const images: HTMLImageElement[] = [];
    let count = 0;
    for (let i = 1; i <= VAYU.frames.count; i++) {
      const img = new Image();
      img.decoding = "async";
      img.addEventListener("load", () => {
        count += 1;
        setLoaded(count);
        if (i - 1 === currentRef.current) draw(currentRef.current);
      });
      img.src = VAYU.frames.path(i);
      images.push(img);
    }
    framesRef.current = images;

    const trigger = ScrollTrigger.create({
      end: "bottom bottom",
      onUpdate: (self) => {
        const index = Math.min(VAYU.frames.count - 1, Math.round(self.progress * (VAYU.frames.count - 1)));
        if (index !== currentRef.current) {
          currentRef.current = index;
          requestAnimationFrame(() => draw(index));
        }
        setProgress(self.progress);
      },
      scrub: 0.4,
      start: "top top",
      trigger: section,
    });
    const onResize = () => draw(currentRef.current);
    window.addEventListener("resize", onResize);
    return () => {
      trigger.kill();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const beat = BEATS.findIndex((b) => progress >= b.from && progress < b.to);
  const show = (i: number) =>
    `transition-all duration-500 ${beat === i ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"}`;

  return (
    <section ref={sectionRef} className="relative h-[420vh] bg-[#cdc7bd]" aria-label="VAYU One, 360 degree view">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {loaded < 6 && (
          <img
            src="/vayu/hero.webp"
            alt="VAYU One sneaker in Chalk"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-5 pt-20 pb-24 md:px-10 md:pt-24">
          <div className={`absolute inset-x-5 top-24 md:inset-x-10 md:top-28 ${show(0)}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a4b16]">
              The everyday city sneaker
            </p>
            <h1 className="mt-3 text-6xl font-semibold tracking-tight text-[#141210] md:text-8xl">VAYU One.</h1>
            <p className="mt-4 max-w-md text-lg text-[#3a352f] md:text-xl">
              12,000 steps, one monsoon, zero blisters. Built for the way Indian cities actually walk.
            </p>
            <CroNote id="hero" />
          </div>

          <div className={`absolute inset-x-5 bottom-28 md:inset-x-10 md:bottom-24 md:max-w-sm ${show(1)}`}>
            <p className="text-4xl font-semibold tracking-tight text-[#141210] md:text-5xl">Light as air.</p>
            <p className="mt-3 text-[#3a352f]">
              260 grams in UK 9. The name means wind in Sanskrit, and you'll feel why on the stairs.
            </p>
          </div>

          <div className={`absolute inset-x-5 bottom-28 md:right-10 md:left-auto md:bottom-24 md:max-w-sm md:text-right ${show(2)}`}>
            <p className="text-4xl font-semibold tracking-tight text-[#141210] md:text-5xl">Grips like it means it.</p>
            <p className="mt-3 text-[#3a352f]">
              Siped gum rubber for wet tiles, metro stairs and the puddle you didn't see.
            </p>
          </div>

          <div className={`absolute inset-x-5 bottom-24 md:inset-x-10 ${show(3)}`}>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-5xl font-semibold tracking-tight text-[#141210] md:text-6xl">
                  ₹{VAYU.price.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-sm text-[#3a352f]">{VAYU.emi} · {VAYU.compareNote}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="#fit" className="rounded-full bg-[#141210] px-6 py-3.5 text-sm font-semibold text-[#f4f1ea]">
                    Find my size
                  </a>
                  <a href="#buy" className="rounded-full border border-[#141210]/25 bg-white/40 px-6 py-3.5 text-sm font-semibold text-[#141210] backdrop-blur">
                    Choose colour
                  </a>
                </div>
              </div>
              <ul className="grid gap-2 text-sm text-[#3a352f] md:max-w-xs md:text-right">
                {PERKS.map((p) => (
                  <li key={p.title}>
                    <b className="text-[#141210]">{p.title}</b> · {p.body.split(".")[0]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <div className="h-1 w-40 overflow-hidden rounded-full bg-[#141210]/15">
            <div className="h-full bg-[#141210]" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
