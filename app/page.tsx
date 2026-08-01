import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/landing/Hero";
import { TrustBar, Problem, HowItWorks } from "@/components/landing/Story";
import { Features, AssetTypes } from "@/components/landing/Product";
import { Market, GTM, Impact } from "@/components/landing/Business";
import { Testimonials, FAQ, CTA } from "@/components/landing/Close";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <HowItWorks />
        <Features />
        <AssetTypes />
        <Market />
        <GTM />
        <Impact />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
