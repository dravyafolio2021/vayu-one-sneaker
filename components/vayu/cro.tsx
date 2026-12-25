"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

import { CRO_NOTES } from "@/lib/vayu/content";

const CroContext = createContext({ on: false, toggle: () => {} });

export function CroProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cro");
    if (q === "1") setOn(true);
  }, []);
  return (
    <CroContext.Provider value={{ on, toggle: () => setOn((v) => !v) }}>
      {children}
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        className="fixed bottom-20 left-4 z-40 flex items-center gap-2.5 rounded-full bg-[#141210] py-2.5 pl-4 pr-2 text-sm font-medium text-[#f4f1ea] shadow-xl md:bottom-5"
      >
        {!on && <span className="size-2 animate-pulse rounded-full bg-[#e8892f]" />}
        Why this converts
        <span
          className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-[#e8892f]" : "bg-white/20"}`}
        >
          <span
            className={`absolute top-0.5 size-4 rounded-full bg-white transition-transform ${on ? "translate-x-4.5" : "translate-x-0.5"}`}
          />
        </span>
      </button>
    </CroContext.Provider>
  );
}

export function CroNote({ id, dark = false }: { id: keyof typeof CRO_NOTES | string; dark?: boolean }) {
  const { on } = useContext(CroContext);
  const note = CRO_NOTES[id];
  if (!on || !note) return null;
  return (
    <aside
      className={`mt-6 max-w-xl rounded-2xl border-l-4 border-[#e8892f] p-4 text-left text-sm ${dark ? "bg-white/10 text-white/85" : "bg-white/70 text-[#3a352f]"}`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e8892f]">Why this converts</p>
      <p className={`mt-1 font-semibold ${dark ? "text-white" : "text-[#141210]"}`}>{note.principle}</p>
      <p className="mt-1">{note.detail}</p>
      <p className="mt-2 text-xs opacity-70">Moves: {note.moves}</p>
    </aside>
  );
}