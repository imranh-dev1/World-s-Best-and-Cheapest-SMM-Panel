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
              <span className="inline-block rounded-md border border-orange-500/40 bg-orange-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                World&apos;s #1 SMM Panel
              </span>

              <h1
                className={`${heading.className} mt-6 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[44px]`}
              >
                World&apos;s Best and
                <span className="block text-orange-400">
                  Cheapest SMM Panel
                </span>
                Services Provider
              </h1>

              <p className="mt-6 max-w-md text-sm leading-6 text-white/85">
                4,562+ services across 12 platforms. 2.4M+ orders delivered.
                Starting at $0.01/1K. Orders begin in 1 minute.
              </p>
              <p className="mt-2 text-sm text-white/90">
                Special Offer: Deposit $100 and get a 5% Bonus instantly.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="h-11 min-w-36 rounded-lg border border-orange-300/40 bg-gradient-to-b from-orange-400 to-orange-600 px-6 text-sm font-medium text-white shadow-[0_0_30px_rgba(249,115,22,0.55)] hover:from-orange-300 hover:to-orange-500"
                >
                  <Lock className="size-3.5" /> Sign In
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 rounded-lg border-orange-900/70 bg-black/40 px-6 text-sm font-medium text-white hover:border-orange-500/60 hover:bg-black/60 hover:text-white"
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
