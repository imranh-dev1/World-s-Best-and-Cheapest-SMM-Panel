import { Lock } from "lucide-react";
import Image from "next/image";
import { Baloo_2 } from "next/font/google";
import heroBg from "@/assets/bg.png";
import bannerImage from "@/assets/Hero-Image.png";
import Navbar from "@/components/navbar/navbar";
import { Button } from "@/components/ui/button";

const heading = Baloo_2({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function Home() {
  return (
    <main>
      <section
        className="relative overflow-hidden bg-black bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg.src})` }}
      >
        <Navbar />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
          <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-8">
            {/* Left content */}
            <div className="max-w-2xl text-white">
              <span className="inline-block rounded-md border border-[#8F542E] bg-[#231F20] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                World&apos;s #1 SMM Panel
              </span>

              <h1
                className={`${heading.className} mt-2 -skew-x-4 text-4xl font-bold leading-[1.15] tracking-tight font-heading sm:text-5xl lg:text-[48px]`}
              >
                World&apos;s Best and
                <span className="block text-primary">Cheapest SMM Panel</span>
                Services Provider
              </h1>

              <p className="mt-4 max-w-lg text-md leading-6 text-white/85 font-geist">
                4,562+ services across 12 platforms. 2.4M+ orders delivered.
                Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p className="mt-2 text-md text-white/90 font-geist">
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>

              <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="h-14 w-full min-w-[206px] gap-2 rounded-xl border border-[#FE6511]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-6 text-sm font-semibold text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
                >
                  <Lock className="size-4" />
                  Sign In
                </Button>

                <Button
                  size="lg"
                  variant="secondary"
                  className="h-14 w-full min-w-[206px] gap-2 rounded-xl px-6 text-sm font-semibold text-white active:scale-[0.98] sm:w-auto"
                >
                  Create An Account
                </Button>
              </div>
            </div>

            {/* Right image */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <Image
                src={bannerImage}
                alt="SMM panel dashboard preview"
                priority
                className="h-auto w-full drop-shadow-[0_0_60px_rgba(249,115,22,0.35)]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
