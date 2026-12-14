"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Feature = {
  title: string;
  text: string;
  icon: string; // put files in public/images/features/
};

const features: Feature[] = [
  {
    title: "API Integration",
    text: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    icon: "/images/features/api.png",
  },
  {
    title: "Mass Order",
    text: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
    icon: "/images/features/mass-order.png",
  },
  {
    title: "Drip Feed System",
    text: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    icon: "/images/features/drip-feed.png",
  },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0c.8 6.6 4.9 10.7 12 12-7.1 1.3-11.2 5.4-12 12-.8-6.6-4.9-10.7-12-12C7.1 10.7 11.2 6.6 12 0z" />
    </svg>
  );
}

export default function KeyFeatures() {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section className="relative isolate overflow-hidden bg-black px-4 py-20 font-geist text-white sm:px-6">
      {/* Orange side glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(40%_45%_at_100%_35%,rgba(254,101,17,0.16),transparent_70%),radial-gradient(35%_45%_at_0%_90%,rgba(254,101,17,0.12),transparent_70%)]"
      />

      {/* Heading */}
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div aria-hidden="true" className="mb-1 flex items-center gap-1.5 text-white/80">
          <Sparkle className="h-2 w-2" />
          <Sparkle className="h-4 w-4" />
          <Sparkle className="h-2 w-2" />
        </div>

        <span className="rounded-md border border-[#FE6511]/40 bg-[#1a1512] px-3 py-1 text-[10px] text-[#FF8A3D]">
          Key Features
        </span>

        <h2 className="mt-4 font-mono text-xl tracking-wide sm:text-2xl">
          Key Features of <span className="text-[#FF8A3D]">Our SMM Panel</span>
        </h2>

        <p className="mt-5 max-w-lg text-[11px] leading-relaxed text-white/85">
          From API integration to drip-feed control, every feature in our SMM panel is built to
          give resellers, creators, and agencies full control over how their orders run.
        </p>
      </div>

      {/* Cards */}
      <ul
        ref={trackRef}
        className="mx-auto mt-12 flex max-w-5xl snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {features.map((f) => (
          <li
            key={f.title}
            className="min-w-full snap-start rounded-2xl border-2 border-[#8A5A36] bg-[#201e1d] p-5 md:min-w-[calc((100%-3rem)/3)] md:flex-1"
          >
            <div className="flex size-[52px] items-center justify-center rounded-xl border-2 border-[#8A5A36] bg-[#2a2625]">
              <Image
                src={f.icon}
                alt=""
                width={36}
                height={36}
                className="size-9 object-contain"
              />
            </div>

            <h3 className="mt-8 text-sm font-semibold text-[#FF8A3D]">{f.title}</h3>
            <p className="mt-2 text-[11px] leading-[1.55] text-white/85">{f.text}</p>
          </li>
        ))}
      </ul>

      {/* Pager */}
      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => scrollByPage(-1)}
          aria-label="Previous features"
          className="rounded p-1 text-white transition hover:text-[#FF8A3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF8A3D]"
        >
          <ChevronLeft className="size-3.5" aria-hidden="true" />
        </button>

        <span aria-hidden="true" className="h-[3px] w-5 rounded-full bg-[#FF8A3D]" />

        <button
          type="button"
          onClick={() => scrollByPage(1)}
          aria-label="Next features"
          className="rounded p-1 text-[#FF8A3D] transition hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF8A3D]"
        >
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}