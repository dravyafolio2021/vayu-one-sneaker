"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { DAY, LAYERS } from "@/lib/vayu/content";

import { CroNote } from "./cro";
import { ScrollSequence } from "./scroll-sequence";

gsap.registerPlugin(ScrollTrigger);

export function DaySection() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        ease: "none",
        scrollTrigger: {
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          pin: true,
          scrub: 0.6,
          start: "top top",
          trigger: wrap,
        },
        x: () => -distance(),
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={wrapRef} className="overflow-hidden bg-[#141210] text-[#f4f1ea]" aria-labelledby="day-h">
      <div ref={trackRef} className="flex flex-col gap-10 px-5 py-20 md:h-svh md:flex-row md:items-center md:gap-8 md:px-10 md:py-0">
        <div className="shrink-0 md:w-[34vw]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8892f]">A day in VAYU</p>
          <h2 id="day-h" className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            One pair. The whole day.
          </h2>
          <p className="mt-4 max-w-sm text-white/70">
            From the 8:40 metro to the walk home in the rain, without a change of shoes.
          </p>
          <CroNote id="day" dark />
        </div>
        {DAY.map((d) => (
          <article key={d.time} className="shrink-0 md:w-[46vw]">
            <div className="overflow-hidden rounded-3xl">
              <img src={d.image} alt={d.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
            <p className="mt-5 text-sm font-semibold text-[#e8892f]">{d.time}</p>
            <h3 className="mt-1 text-2xl font-semibold">{d.title}</h3>
            <p className="mt-2 max-w-md text-white/70">{d.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AnatomySection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const t = ScrollTrigger.create({
      end: "bottom bottom",
      onUpdate: (self) => setActive(Math.min(LAYERS.length - 1, Math.floor(self.progress * (LAYERS.length + 0.6)) - 1)),
      start: "top top",
      trigger: el,
    });
    return () => t.kill();
  }, []);

  return (
    <section ref={ref} className="relative h-[300vh] bg-[#cdc7bd]" aria-labelledby="anatomy-h">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden md:flex-row">
        <div className="relative z-10 px-5 pt-20 md:w-[38%] md:px-10 md:pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a4b16]">Inside the shoe</p>
          <h2 id="anatomy-h" className="mt-3 text-4xl font-semibold tracking-tight text-[#141210] md:text-6xl">
            Four layers. No filler.
          </h2>
          <ol className="mt-6 grid gap-3 md:mt-10 md:gap-5">
            {LAYERS.map((l, i) => (
              <li
                key={l.label}
                className={`border-l-2 pl-4 transition-all duration-500 ${i <= active ? "border-[#e8892f] opacity-100" : "border-[#141210]/15 opacity-35"}`}
              >
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8a4b16]">{l.label}</p>
                <p className="font-semibold text-[#141210]">{l.title}</p>
                <p className={`text-sm text-[#3a352f] ${i === active ? "block" : "hidden md:block"}`}>{l.body}</p>
              </li>
            ))}
          </ol>
          <CroNote id="anatomy" />
        </div>
        <div className="relative flex-1">
          <img
            src="/vayu/layers.webp"
            alt="VAYU One taken apart: knit upper, insole, foam midsole and gum outsole"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700"
            style={{ transform: `scale(${1.02 + Math.max(active, 0) * 0.03})` }}
          />
        </div>
      </div>
    </section>
  );
}

export function RainSection() {
  return (
    <ScrollSequence
      bg="#0e1114"
      count={96}
      height="260vh"
      label="Rain beading off the VAYU knit in slow motion"
      poster="/vayu/rain.webp"
      prefix="/vayu/rain/r"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 text-white md:justify-center md:px-10 md:pb-0">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7cc4d8]">The monsoon test</p>
        <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight md:text-6xl">
          Rain rolls off. Your socks stay dry.
        </h2>
        <p className="mt-4 max-w-md text-white/75">
          A water-repellent finish on the knit makes drops bead and slide away instead of soaking in. Caught in a
          downpour? Dry again in about 40 minutes.
        </p>
        <div className="mt-6 flex gap-8 text-sm">
          <div>
            <p className="text-3xl font-semibold">40 min</p>
            <p className="text-white/60">to dry after a soak</p>
          </div>
          <div>
            <p className="text-3xl font-semibold">0</p>
            <p className="text-white/60">squelch on the walk home</p>
          </div>
        </div>
        <CroNote id="rain" dark />
      </div>
    </ScrollSequence>
  );
}

export function GripSection() {
  return (
    <>
      <ScrollSequence
        bg="#141210"
        count={96}
        height="240vh"
        label="VAYU One stepping through a monsoon puddle on a Mumbai street"
        poster="/vayu/street.webp"
        prefix="/vayu/street/s"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 text-white md:px-10 md:pb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8892f]">Wet-road grip</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">
            Built for the puddle you didn't see.
          </h2>
          <p className="mt-4 max-w-md text-white/75">
            Hexagon grip pods spread your weight, and deep sipes under the forefoot channel water away, so wet tiles
            and metro stairs feel like dry ground.
          </p>
        </div>
      </ScrollSequence>
      <section className="bg-[#141210] px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl bg-[#cdc7bd]">
            <img src="/vayu/outsole.webp" alt="VAYU One gum outsole with hexagon grip pods" loading="lazy" className="w-full" />
          </div>
          <div className="text-[#f4f1ea]">
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">The outsole, up close.</p>
            <ul className="mt-5 grid gap-3 text-white/70">
              <li><b className="text-white">Gum rubber</b> stays grippy when it's wet, unlike hard rubber that skates.</li>
              <li><b className="text-white">Hexagon pods</b> flex independently, so more rubber touches the ground.</li>
              <li><b className="text-white">Forefoot sipes</b> push water out from under you as you step.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
