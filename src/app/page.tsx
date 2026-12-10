import CounterSection from "@/components/counter/counter";
import GlobalGrowthSection from "@/components/global-growth/global-growth";
import HeroBanner from "@/components/hero-banner/hero-banner";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <GlobalGrowthSection />
      <CounterSection />
    </main>
  );
}
