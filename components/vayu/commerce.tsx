"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

import { COLOURWAYS, SIZES, VAYU } from "@/lib/vayu/content";
import { BRANDS, type Brand, type FitResult, recommendSize, type Use, type Width } from "@/lib/vayu/fit";

import { CroNote } from "./cro";

const SelectionContext = createContext<{
  colour: string;
  setColour: (c: string) => void;
  size: number | null;
  setSize: (s: number | null) => void;
  fitSize: number | null;
  setFitSize: (s: number | null) => void;
}>({
  colour: "chalk",
  fitSize: null,
  setColour: () => {},
  setFitSize: () => {},
  setSize: () => {},
  size: null,
});

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [colour, setColour] = useState("chalk");
  const [size, setSize] = useState<number | null>(null);
  const [fitSize, setFitSize] = useState<number | null>(null);
  return (
    <SelectionContext.Provider value={{ colour, fitSize, setColour, setFitSize, setSize, size }}>
      {children}
    </SelectionContext.Provider>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 rounded-xl px-4 text-sm font-medium transition-colors ${active ? "bg-[#141210] text-[#f4f1ea]" : "bg-white text-[#141210] hover:bg-[#ece7dd]"}`}
    >
      {children}
    </button>
  );
}

export function FitFinder() {
  const { setFitSize, setSize } = useContext(SelectionContext);
  const [brand, setBrand] = useState<Brand | null>(null);
  const [usual, setUsual] = useState<number | null>(null);
  const [width, setWidth] = useState<Width | null>(null);
  const [use, setUse] = useState<Use | null>(null);
  const [result, setResult] = useState<FitResult | null>(null);
  const [showTrace, setShowTrace] = useState(false);

  const ready = brand && usual && width && use;
  const run = () => {
    if (!ready) return;
    const r = recommendSize({ brand, size: usual, use, width });
    setResult(r);
    setFitSize(r.size);
    setSize(r.size);
  };

  return (
    <section id="fit" className="scroll-mt-16 bg-[#f4f1ea] px-5 py-20 md:px-10 md:py-28" aria-labelledby="fit-h">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a4b16]">Fit finder</p>
          <h2 id="fit-h" className="mt-3 text-4xl font-semibold tracking-tight text-[#141210] md:text-5xl">
            Your size, from the shoes you already own.
          </h2>
          <p className="mt-4 max-w-md text-[#3a352f]">
            Four taps. We convert from the brand you wear today, adjust for your foot and how you'll use them, and
            show you exactly how we got there.
          </p>
          <CroNote id="fit" />
        </div>

        <div className="rounded-3xl bg-[#e6e0d5] p-5 md:p-7">
          <fieldset>
            <legend className="text-sm font-semibold text-[#141210]">1. Which brand fits you best today?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {BRANDS.map((b) => (
                <Chip key={b.id} active={brand === b.id} onClick={() => setBrand(b.id)}>
                  {b.label}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-[#141210]">2. Your usual UK size in that brand</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11].map((s) => (
                <Chip key={s} active={usual === s} onClick={() => setUsual(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-[#141210]">3. Your feet are</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {(["narrow", "regular", "wide"] as Width[]).map((w) => (
                <Chip key={w} active={width === w} onClick={() => setWidth(w)}>
                  {w[0].toUpperCase() + w.slice(1)}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-[#141210]">4. Mostly for</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {(
                [
                  ["commute", "Commute & office"],
                  ["walking", "Long walks"],
                  ["gym", "Gym & training"],
                ] as [Use, string][]
              ).map(([u, label]) => (
                <Chip key={u} active={use === u} onClick={() => setUse(u)}>
                  {label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            disabled={!ready}
            onClick={run}
            className="mt-7 min-h-12 w-full rounded-full bg-[#141210] text-sm font-semibold text-[#f4f1ea] disabled:opacity-35"
          >
            Find my VAYU size
          </button>

          {result && (
            <div className="mt-6 rounded-2xl bg-white p-5" aria-live="polite">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8a4b16]">Your size</p>
                  <p className="text-5xl font-semibold tracking-tight text-[#141210]">UK {result.size}</p>
                </div>
                <span className="rounded-full bg-[#eef6ec] px-3 py-1 text-xs font-semibold text-[#2f6b2a]">
                  {result.confidence} confidence
                </span>
              </div>
              <p className="mt-3 text-sm text-[#3a352f]">{result.reason}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="#buy" className="rounded-full bg-[#e8892f] px-5 py-3 text-sm font-semibold text-[#141210]">
                  Choose colour in UK {result.size}
                </a>
                <button
                  type="button"
                  onClick={() => setShowTrace((v) => !v)}
                  className="rounded-full border border-[#141210]/20 px-5 py-3 text-sm font-semibold text-[#141210]"
                >
                  {showTrace ? "Hide" : "Show"} how the agent decided
                </button>
              </div>
              {showTrace && (
                <ol className="mt-4 grid gap-2 font-mono text-xs">
                  {result.trace.map((t, i) => (
                    <li key={t.tool} className="rounded-lg bg-[#141210] p-3 text-[#e9e4da]">
                      <p>
                        <span className="text-[#e8892f]">{i + 1}. {t.tool}</span>
                        <span className="text-white/50">({t.input})</span>
                        <span className="float-right text-white/40">{t.ms} ms</span>
                      </p>
                      <p className="mt-1 text-white/80">→ {t.output}</p>
                    </li>
                  ))}
                  <li className="px-1 pt-1 text-[#3a352f]">
                    Deterministic tools, no LLM call: instant, free and the same answer every time. AI assistants can
                    run the same tools through the store's MCP endpoint.
                  </li>
                </ol>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function BuyBox() {
  const { colour, fitSize, setColour, setSize, size } = useContext(SelectionContext);
  const current = COLOURWAYS.find((c) => c.id === colour) ?? COLOURWAYS[0];
  const href = `/products/${VAYU.productHandle}?Colour=${encodeURIComponent(current.name)}${size ? `&Size=${encodeURIComponent(`UK ${size}`)}` : ""}`;

  return (
    <section id="buy" className="scroll-mt-16 bg-[#cdc7bd] px-5 py-20 md:px-10 md:py-28" aria-labelledby="buy-h">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-[#d6d0c6]">
          <img src={current.image} alt={`VAYU One in ${current.name}`} className="aspect-[16/10] w-full object-cover md:aspect-[4/3]" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a4b16]">VAYU One</p>
          <h2 id="buy-h" className="mt-2 text-4xl font-semibold tracking-tight text-[#141210] md:text-5xl">
            Pick yours.
          </h2>
          <p className="mt-3 text-3xl font-semibold text-[#141210]">₹{VAYU.price.toLocaleString("en-IN")}</p>
          <p className="text-sm text-[#3a352f]">{VAYU.emi} · Free delivery · COD available</p>

          <p className="mt-7 text-sm font-semibold text-[#141210]">
            Colour · <span className="font-normal">{current.name}</span>
          </p>
          <div className="mt-3 flex gap-3">
            {COLOURWAYS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setColour(c.id)}
                aria-label={c.name}
                aria-pressed={colour === c.id}
                className={`size-11 rounded-full ring-offset-2 ring-offset-[#cdc7bd] ${colour === c.id ? "ring-2 ring-[#141210]" : ""}`}
                style={{ background: c.swatch }}
              />
            ))}
          </div>
          <p className="mt-1 text-xs text-[#3a352f]">{current.note}</p>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm font-semibold text-[#141210]">Size (UK)</p>
            <a href="#fit" className="text-xs font-semibold text-[#8a4b16] underline underline-offset-2">
              {fitSize ? `Fit finder says UK ${fitSize}` : "Not sure? Use the fit finder"}
            </a>
          </div>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`relative min-h-12 rounded-xl text-sm font-semibold ${size === s ? "bg-[#141210] text-[#f4f1ea]" : "bg-white/80 text-[#141210]"}`}
              >
                {s}
                {fitSize === s && <span className="absolute -top-1.5 -right-1.5 size-3 rounded-full bg-[#e8892f]" />}
              </button>
            ))}
          </div>

          <a
            href={size ? href : "#fit"}
            className={`mt-6 flex min-h-13 w-full items-center justify-center rounded-full text-sm font-semibold ${size ? "bg-[#141210] text-[#f4f1ea]" : "bg-[#141210]/30 text-[#141210]"}`}
          >
            {size ? `Add UK ${size} · ${current.name} to bag` : "Select a size"}
          </a>
          <p className="mt-3 text-xs text-[#3a352f]">Free size exchange in 48 h · 30-day wear test · 6-month warranty</p>
          <CroNote id="buy" />
        </div>
      </div>
    </section>
  );
}

export function MobileBar() {
  const { size } = useContext(SelectionContext);
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-full bg-[#f4f1ea]/95 py-2 pl-5 pr-2 shadow-xl backdrop-blur md:hidden">
      <div>
        <p className="text-base font-semibold text-[#141210]">₹{VAYU.price.toLocaleString("en-IN")}</p>
        <p className="text-[11px] text-[#3a352f]">{size ? `UK ${size} selected` : "COD · free exchange"}</p>
      </div>
      <a href={size ? "#buy" : "#fit"} className="rounded-full bg-[#141210] px-5 py-3 text-sm font-semibold text-[#f4f1ea]">
        {size ? "Add to bag" : "Find my size"}
      </a>
    </div>
  );
}
