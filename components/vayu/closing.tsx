import { COMPARE, FAQ, OBJECTIONS, PERKS } from "@/lib/vayu/content";

import { CroNote } from "./cro";

export function Objections() {
  return (
    <section className="bg-[#f4f1ea] px-5 py-20 md:px-10 md:py-28" aria-labelledby="obj-h">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a4b16]">Still deciding?</p>
        <h2 id="obj-h" className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-[#141210] md:text-5xl">
          Six reasons people don't buy shoes online. Answered.
        </h2>
        <CroNote id="objections" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {OBJECTIONS.map((o) => (
            <div key={o.q} className="rounded-3xl bg-white p-6">
              <p className="text-xl font-semibold tracking-tight text-[#141210]">"{o.q}"</p>
              <p className="mt-3 text-[#3a352f]">{o.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Compare() {
  return (
    <section className="bg-[#f4f1ea] px-5 pb-20 md:px-10 md:pb-28" aria-labelledby="cmp-h">
      <div className="mx-auto max-w-6xl">
        <h2 id="cmp-h" className="text-3xl font-semibold tracking-tight text-[#141210] md:text-4xl">
          How VAYU compares
        </h2>
        <div className="mt-6 overflow-x-auto rounded-3xl bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#141210]/10">
                <th className="p-4" />
                {COMPARE.columns.map((c, i) => (
                  <th key={c} className={`p-4 font-semibold ${i === 0 ? "text-[#141210]" : "text-[#7b7267]"}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-b border-[#141210]/5 last:border-0">
                  <th scope="row" className="p-4 font-medium text-[#141210]">{label}</th>
                  {cells.map((c, i) => (
                    <td key={c} className={`p-4 ${i === 0 ? "font-semibold text-[#141210]" : "text-[#7b7267]"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="bg-white px-5 py-20 md:px-10 md:py-24" aria-labelledby="faq-h">
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-h" className="text-3xl font-semibold tracking-tight text-[#141210] md:text-4xl">Questions</h2>
        <div className="mt-6 divide-y divide-[#141210]/10 border-y border-[#141210]/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#141210]">
                {f.q}
                <span className="text-2xl text-[#e8892f] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[#3a352f]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#141210] px-5 py-24 text-center text-[#f4f1ea] md:py-32">
      <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
        Your city, your day, one pair.
      </h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#fit" className="rounded-full bg-[#e8892f] px-7 py-4 text-sm font-semibold text-[#141210]">
          Find my size
        </a>
        <a href="#buy" className="rounded-full border border-white/25 px-7 py-4 text-sm font-semibold">
          Shop VAYU One
        </a>
      </div>
      <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-white/60">
        {PERKS.map((p) => (
          <li key={p.title}>{p.title}</li>
        ))}
      </ul>
      <p className="mx-auto mt-14 max-w-xl text-xs text-white/40">
        VAYU is a design concept by Claraverse, built by Dravya Bansal to show a CRO-led, agent-ready Shopify
        storefront. It is not a real brand; products, prices and offers are illustrative and nothing is for sale.
      </p>
    </section>
  );
}