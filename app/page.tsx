import type { Metadata } from "next";

import { Compare, Faq, FinalCta, Objections } from "@/components/vayu/closing";
import { BuyBox, FitFinder, MobileBar, SelectionProvider } from "@/components/vayu/commerce";
import { CroProvider } from "@/components/vayu/cro";
import { HeroSequence } from "@/components/vayu/hero-sequence";
import { SmoothScroll } from "@/components/vayu/smooth-scroll";
import { AnatomySection, DaySection, GripSection, RainSection } from "@/components/vayu/story";
import { shopConfig } from "@/lib/config";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const title = "VAYU One, the everyday city sneaker";
  const description =
    "A rain-ready, featherweight sneaker for Indian cities. Find your size from the brand you already wear, with free exchange and cash on delivery.";
  return {
    alternates: buildAlternates({ pathname: "/" }),
    description,
    openGraph: buildOpenGraph({ description, title, type: "website", url: "/" }),
    title: `${title} | ${shopConfig.site.name}`,
  };
}

export default function HomePage() {
  return (
    <SmoothScroll>
      <CroProvider>
        <SelectionProvider>
          <HeroSequence />
          <DaySection />
          <AnatomySection />
          <RainSection />
          <GripSection />
          <FitFinder />
          <BuyBox />
          <Objections />
          <Compare />
          <Faq />
          <FinalCta />
          <MobileBar />
        </SelectionProvider>
      </CroProvider>
    </SmoothScroll>
  );
}