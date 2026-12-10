import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalGrowthSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-0">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div>
            <span className="inline-block font-geist rounded-md border border-[#8F542E] bg-[#231F20] px-3 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-orange-400">
              Global Leader in SMM
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary sm:text-4xl font-mono">
              #1 Global Growth Platform
            </h2>

            <p className="mt-2 font-mono text-3xl font-medium leading-[1.4] text-[#F7F2F2] sm:text-[32px]">
              Join us today, and let&apos;s take your social media expertise to
              the next level!
            </p>
          </div>

          {/* Right */}
          <div className="pl-22">
            <p className="text-md leading-6 text-neutral-400 font-geist">
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries, with one dashboard, fast delivery, and pricing that
              actually leaves room for profit.
            </p>

            <Button
              size="lg"
              className="h-14 w-full mt-6 min-w-[206px] gap-2 rounded-xl border border-[#FE6511]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-6  font-semibold text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              Get In Touch
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Stars overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[url('/images/star.png')] bg-[position:right_60px_top_40px] bg-no-repeat"
      />
    </section>
  );
}
