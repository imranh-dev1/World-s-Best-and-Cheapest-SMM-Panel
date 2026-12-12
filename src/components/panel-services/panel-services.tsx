"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Platform = { id: string; label: string };

const rowOne: Platform[] = [
  { id: "facebook", label: "Facebook" },
  { id: "instagram", label: "Instagram" },
  { id: "youtube", label: "YouTube" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "x", label: "X (Twitter)" },
  { id: "tiktok", label: "TikTok" },
];

const rowTwo: Platform[] = [
  { id: "telegram", label: "Telegram" },
  { id: "spotify", label: "Spotify" },
  { id: "soundcloud", label: "Sound Cloud" },
  { id: "threads", label: "Threads" },
  { id: "discord", label: "Discord" },
  { id: "traffic", label: "Traffic" },
  { id: "shopee", label: "Shopee" },
];

const allPlatforms = [...rowOne, ...rowTwo];
const descriptions: Record<string, string> = {
  facebook:
    "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
};

const getDescription = (p: Platform) =>
  descriptions[p.id] ??
  `Use our ${p.label} SMM panel to grow your reach, boost engagement, and build a stronger presence on ${p.label}. Choose a reputable provider that prioritizes security and follows best practices to keep your accounts safe.`;

const orangeGlow =
  "border border-[#FE6511]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB]";

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0Z" />
    </svg>
  );
}

function PlatformTab({
  platform,
  active,
  onSelect,
}: {
  platform: Platform;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <Button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      variant={active ? "default" : "secondary"}
      className="h-14 w-full gap-2 rounded-xl px-6 text-md font-semibold text-white active:scale-[0.98] sm:w-auto"
    >
      <Image
        src={`/images/services/platforms/${platform.id}.png`}
        alt=""
        width={20}
        height={20}
        className="size-5 object-contain"
      />
      {platform.label}
    </Button>
  );
}

export default function SmmServicesSection() {
  const [activeId, setActiveId] = useState("facebook");
  const active = allPlatforms.find((p) => p.id === activeId) ?? allPlatforms[0];

  return (
    <section className="relative isolate w-full overflow-hidden py-20 bg-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/bg.png')] bg-cover bg-center bg-no-repeat opacity-70"
      />
      {/* Top & bottom orange hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-[1408px] bg-gradient-to-r from-transparent via-[#FE6511]/60 to-transparent shadow-[0px_4px_16px_0px_#C8A15D]"
      />

      <div className="mx-auto max-w-[1408px] px-6 xl:px-0">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 text-white">
            <Sparkle className="size-2.5" />
            <Sparkle className="size-5" />
            <Sparkle className="size-8" />
            <Sparkle className="size-5" />
            <Sparkle className="size-2.5" />
          </div>

          <span className="mt-3 rounded-lg border border-[#FE6511]/40 bg-[#FE6511]/10 px-4 py-1.5 font-mono text-xs text-primary">
            SMM Panel Services
          </span>

          <h2 className="mt-5 font-mono text-2xl font-medium leading-tight text-white md:text-[32px]">
            Our Affordable{" "}
            <span className="text-primary">SMM Panel Services</span> for Your
            Brand Success
          </h2>

          <p className="mt-5 max-w-3xl font-geist text-base leading-6 text-white/80">
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and
            drive conversions without overspending on social media marketing.
          </p>
        </div>

        {/* Platform tabs */}
        <div className="mt-[72px] space-y-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {rowOne.map((p) => (
              <PlatformTab
                key={p.id}
                platform={p}
                active={p.id === activeId}
                onSelect={() => setActiveId(p.id)}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {rowTwo.map((p) => (
              <PlatformTab
                key={p.id}
                platform={p}
                active={p.id === activeId}
                onSelect={() => setActiveId(p.id)}
              />
            ))}
          </div>
        </div>

        {/* Detail card */}
        <div className="mt-[70px] grid items-center gap-8 rounded-2xl border border-[#FE6511]/40 p-6 bg-transparent lg:min-h-[497px] lg:grid-cols-2 lg:gap-0 lg:p-0 border border-transparent font-geist text-white [background:linear-gradient(rgba(22,22,22,0.85),rgba(22,22,22,0.85))_padding-box,url('/images/button-secondary-bg.png')_center/auto_padding-box,linear-gradient(#161616,#161616)_padding-box,linear-gradient(152.14deg,rgba(253,245,166,0.7)_9.96%,rgba(255,138,61,0.7)_100%)_border-box] [background-origin:border-box] [background-clip:padding-box,padding-box,padding-box,border-box] blackdrop-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB]">
          <div className="relative mx-auto h-[320px] w-full max-w-[560px] lg:h-[430px]">
            <Image
              src={`/images/services/${active.id}.png`}
              alt={`${active.label} SMM panel`}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-contain"
            />
          </div>

          <div className="lg:pr-16">
            <h3 className="font-geist text-[24px] font-semibold leading-8 text-primary">
              Best SMM Panel for {active.label}
            </h3>
            <p className="mt-4 max-w-[600px] font-geist text-base leading-6 text-white/80">
              {getDescription(active)}
            </p>
            <Button
              size="lg"
              className={cn(
                "mt-8 h-14 w-full gap-2 rounded-xl px-6 font-semibold transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto",
                orangeGlow,
              )}
            >
              Our {active.label} Service
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-[58px] flex justify-center">
          <Button
            size="lg"
            className={cn(
              "h-14 w-full min-w-[206px] gap-2 rounded-xl px-6 font-semibold transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto",
              orangeGlow,
            )}
          >
            View More Services &amp; Prices
            <ArrowUpRight className="size-4" />
          </Button>
        </div>

        <div className="mt-20 inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FE6511]/60 to-transparent shadow-[0px_4px_16px_0px_#C8A15D]" />
      </div>
    </section>
  );
}
