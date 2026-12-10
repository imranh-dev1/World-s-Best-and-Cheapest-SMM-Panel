import CounterSection from "@/components/counter/counter";
import GlobalGrowthSection from "@/components/global-growth/global-growth";
import HeroBanner from "@/components/hero-banner/hero-banner";
import SmmServicesSection from "@/components/panel-services/panel-services";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <GlobalGrowthSection />
      <CounterSection />
      <SmmServicesSection />
    </main>
  );
}
