import { Comparison } from "@/components/sections/home/Comparison";
import { Customers } from "@/components/sections/home/Customers";
import { ExpertsAccess } from "@/components/sections/home/ExpertsAccess";
import { ExpertsTeam } from "@/components/sections/home/ExpertsTeam";
import { Hero } from "@/components/sections/home/Hero";
import { HomeFaq } from "@/components/sections/home/HomeFaq";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { IndustriesTabs } from "@/components/sections/home/IndustriesTabs";
import { Integrations } from "@/components/sections/home/Integrations";
import { LogoStrip } from "@/components/sections/home/LogoStrip";
import { PricingPreview } from "@/components/sections/home/PricingPreview";
import { ProblemSection } from "@/components/sections/home/ProblemSection";
import { ResourcesPreview } from "@/components/sections/home/ResourcesPreview";
import { Security } from "@/components/sections/home/Security";
import { ServicesBento } from "@/components/sections/home/ServicesBento";
import { StatsPanel } from "@/components/sections/home/StatsPanel";
import { WhoWeWorkWith } from "@/components/sections/home/WhoWeWorkWith";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${site.name} — Bookkeeping, Tax & CFO for Growing Businesses`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

/** Sections after the first screen; each one is laid out and painted only as it nears the viewport. */
const belowTheFold = [
  StatsPanel,
  ProblemSection,
  ServicesBento,
  HowItWorks,
  ExpertsAccess,
  WhoWeWorkWith,
  IndustriesTabs,
  Integrations,
  Comparison,
  Security,
  Customers,
  ExpertsTeam,
  PricingPreview,
  ResourcesPreview,
  HomeFaq,
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      {belowTheFold.map((Section, i) => (
        <div key={i} className="defer-render">
          <Section />
        </div>
      ))}
      <CtaBand />
    </>
  );
}
