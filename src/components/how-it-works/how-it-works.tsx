import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";

type Step = {
  numeral: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  primary?: boolean;
};

const steps: Step[] = [
  {
    numeral: "I",
    title: "Sign Up",
    text: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: "Sign Up Now",
    href: "/signup",
    primary: true,
  },
  {
    numeral: "II",
    title: "Add Funds",
    text: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: "Check Payment Methods",
    href: "/payment-methods",
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    text: "4,562+ services across 12 platforms — find the right service for your campaign.",
    cta: "Check Our Service",
    href: "/services",
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    text: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    cta: "Sign Up Now",
    href: "/signup",
  },
  {
    numeral: "V",
    title: "Get Result",
    text: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    cta: "Sign Up Now",
    href: "/signup",
  },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 0c.8 6.6 4.9 10.7 12 12-7.1 1.3-11.2 5.4-12 12-.8-6.6-4.9-10.7-12-12C7.1 10.7 11.2 6.6 12 0z" />
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-4 py-20 font-geist text-white sm:px-6">
      {/* Background world map (put your image at public/images/world-map.png) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/world-map.png')] bg-contain bg-center bg-no-repeat opacity-30"
      />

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
          How does SMM Panel Work?
        </span>

        <h2 className="mt-5 font-mono text-2xl font-medium leading-tight text-white md:text-[32px]">
          Want To Start Placing Orders On Our Panel?
          <br />
          <span className="text-primary">Follow These Easy Steps.</span>
        </h2>
      </div>

      {/* Steps */}
      <ol className="mx-auto mt-14 grid max-w-7xl gap-x-10 gap-y-8 pl-3 md:grid-cols-2">
        {steps.map((step) => (
          <li
            key={step.numeral}
            className="relative flex min-h-[160px] flex-col items-start justify-center rounded-2xl border border-[#FE6511]/40 bg-[#1b1918]/90 p-6 pl-7 shadow-[0_4px_30px_rgba(254,101,17,0.08)] md:odd:last:col-start-1"
          >
            {/* Pattern layer (clipped to the card; the badge below is not) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl bg-[url('/images/star-pattern.svg')]"
            />

            {/* Numeral badge overlapping the left edge */}
            <span
              aria-hidden="true"
              className="absolute -left-3 top-5 flex h-6 min-w-6 items-center justify-center rounded-[3px] bg-gradient-to-b from-[#FF8A3D] to-[#C9480A] px-1.5 font-serif text-[11px] font-semibold text-[#FFE9D6] shadow-[0_0_10px_rgba(254,101,17,0.45)]"
            >
              {step.numeral}
            </span>

            <h3 className="relative text-lg font-medium">{step.title}</h3>
            <p className="relative mt-2 max-w-[22rem] text-[11px] leading-relaxed text-white/80">
              {step.text}
            </p>

            <Button
              size="lg"
              type="button"
              aria-pressed={step.primary}
              variant={step.primary ? "default" : "secondary"}
              className="h-14 w-full mt-6 min-w-[206px] gap-2 rounded-xl border border-[#FE6511]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-6  font-semibold text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              {step.cta}
              <ArrowUpRight className="size-4" />
            </Button>
          </li>
        ))}
      </ol>

      {/* Bottom CTA */}
      <div className="mt-14 flex justify-center">
        <Button
          size="lg"
          className="h-14 w-full mt-6 min-w-[206px] gap-2 rounded-xl border border-[#FE6511]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-6  font-semibold text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
        >
          Get Started
          <ArrowUpRight className="size-4" />
        </Button>
      </div>
    </section>
  );
}
