import { AgentSpotlight } from "@/components/agent/AgentSpotlight";
import { Developers } from "@/components/developers/Developers";
import { FinalCta } from "@/components/final-cta/FinalCta";
import { Hero } from "@/components/hero/Hero";
import { Languages } from "@/components/languages/Languages";
import { Products } from "@/components/products/Products";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { UseCases } from "@/components/use-cases/UseCases";
import { WhyMansa } from "@/components/why/WhyMansa";

/**
 * Narrative: what it is (hero) → what it does (products) → why it matters (why)
 * → proof (languages) → depth (agent, use cases) → build with it (developers) → act (final CTA).
 */
export default function Home() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Products />
        <WhyMansa />
        <Languages />
        <AgentSpotlight />
        <UseCases />
        <Developers />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
