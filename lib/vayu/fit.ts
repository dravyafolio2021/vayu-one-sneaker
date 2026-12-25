export type Brand = "nike" | "adidas" | "puma" | "asics" | "skechers" | "other";
export type Width = "narrow" | "regular" | "wide";
export type Use = "commute" | "walking" | "gym";

export interface FitInput {
  brand: Brand;
  size: number;
  width: Width;
  use: Use;
}

export interface TraceStep {
  tool: string;
  input: string;
  output: string;
  ms: number;
}

export interface FitResult {
  size: number;
  confidence: "High" | "Medium";
  reason: string;
  trace: TraceStep[];
}

export const BRANDS: { id: Brand; label: string; offset: number; note: string }[] = [
  { id: "nike", label: "Nike", offset: 0.5, note: "runs about half a size small" },
  { id: "adidas", label: "Adidas", offset: 0, note: "fits like VAYU" },
  { id: "puma", label: "Puma", offset: 0, note: "fits like VAYU" },
  { id: "asics", label: "ASICS", offset: 0.5, note: "runs about half a size small" },
  { id: "skechers", label: "Skechers", offset: -0.5, note: "runs about half a size big" },
  { id: "other", label: "Bata / other", offset: 0, note: "treated as standard UK sizing" },
];

const AVAILABLE = [6, 7, 8, 9, 10, 11];

// Deterministic sizing logic: every step is a "tool" so the trace shows how the answer was reached.
export function recommendSize(input: FitInput): FitResult {
  const brand = BRANDS.find((b) => b.id === input.brand) ?? BRANDS[5];
  const trace: TraceStep[] = [];

  let size = input.size + brand.offset;
  trace.push({
    tool: "lookup_brand_fit",
    input: `${brand.label}, UK ${input.size}`,
    output: `${brand.note} → UK ${size}`,
    ms: 4,
  });

  let widthNote = "regular width, no change";
  if (input.width === "wide") {
    size += 0.5;
    widthNote = "wide foot → +0.5 for toe room";
  } else if (input.width === "narrow") {
    widthNote = "narrow foot → keep size, lace the top eyelet";
  }
  trace.push({ tool: "adjust_for_width", input: input.width, output: `${widthNote} → UK ${size}`, ms: 2 });

  const useNote =
    input.use === "walking"
      ? "long walks → round up, feet swell by evening"
      : input.use === "gym"
        ? "gym → round down for a locked-in fit"
        : "commute → round to nearest, up on a tie";
  let rounded: number;
  if (Number.isInteger(size)) rounded = size;
  else rounded = input.use === "gym" ? Math.floor(size) : Math.ceil(size);
  rounded = Math.min(11, Math.max(6, rounded));
  trace.push({
    tool: "round_to_available",
    input: `UK ${size}, ${input.use}`,
    output: `${useNote} → UK ${rounded} (VAYU comes in UK ${AVAILABLE[0]}–${AVAILABLE[AVAILABLE.length - 1]})`,
    ms: 1,
  });

  const exact = Number.isInteger(size);
  trace.push({
    tool: "check_stock",
    input: `UK ${rounded}, all colourways`,
    output: "in stock, ships in 24 h (demo data until the Shopify store is connected)",
    ms: 38,
  });

  return {
    size: rounded,
    confidence: exact && input.width !== "wide" ? "High" : "Medium",
    reason: exact
      ? `${brand.label} UK ${input.size} maps straight to VAYU UK ${rounded}.`
      : `You're between sizes, so we picked UK ${rounded} for ${input.use === "gym" ? "a snug, locked-in" : "an all-day comfortable"} fit. Free exchange if it's not right.`,
    trace,
  };
}
