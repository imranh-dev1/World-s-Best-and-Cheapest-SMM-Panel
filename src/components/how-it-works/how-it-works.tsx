import { ArrowUpRight, Lock } from "lucide-react";
import { Button } from "../ui/button";
import PaymentMethods from "../payment-methods/payment-methods";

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
    <section className=" bg-black px-4 py-20 font-geist text-white sm:px-6 lg:px-0">
      {/* Background world map (put your image at public/images/world-map.png) */}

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

      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-center bg-[url('/images/world-map.png')] bg-no-repeat"
        />
        {/* Steps */}
        <ol className=" mx-auto mt-14 grid max-w-[1408px] gap-x-16 gap-y-16 pl-5 md:grid-cols-2 ">
          {steps.map((step) => (
            <li
              key={step.numeral}
              className="relative flex  flex-col items-start justify-center rounded-2xl border border-transparent p-8 shadow-[0_4px_30px_rgba(254,101,17,0.08)] md:odd:last:col-start-1 [background:linear-gradient(#1b1918,#1b1918)_padding-box,linear-gradient(152.14deg,rgba(253,245,166,0.7)_9.96%,rgba(255,138,61,0.7)_100%)_border-box]"
            >
              {/* Pattern layer (clipped to the card; the badge below is not) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl bg-[url('/images/star-pattern.svg')] "
              />

              {/* Numeral badge overlapping the left edge */}
              <span
                aria-hidden="true"
                className="absolute -left-4.5 top-7.5 flex h-9 min-w-9 items-center justify-center rounded-[3px] bg-primary px-1.5 font-serif text-md font-semibold tracking-wide text-white shadow-[0_0_10px_rgba(254,101,17,0.45)]"
              >
                {step.numeral}
              </span>

              <h3 className="relative font-medium font-geist text-2xl">
                {step.title}
              </h3>
              <p className="relative mt-2 text-sm max-w-3/4 leading-relaxed text-white/80 pb-6">
                {step.text}
              </p>

              <Button
                type="button"
                aria-pressed={step.primary}
                variant={step.primary ? "default" : "secondary"}
                className="h-14 w-full gap-2 rounded-xl px-6 text-md font-semibold text-white active:scale-[0.98] sm:w-auto"
              >
                {step.primary ? <Lock className="size-4" /> : ""}
                {step.cta}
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

        <div className="flex flex-col items-center text-center pt-20">
          <div className="flex items-center gap-1.5 text-white">
            <Sparkle className="size-2.5" />
            <Sparkle className="size-5" />
            <Sparkle className="size-8" />
            <Sparkle className="size-5" />
            <Sparkle className="size-2.5" />
          </div>

          <span className="mt-3 rounded-lg border border-[#FE6511]/40 bg-[#FE6511]/10 px-4 py-1.5 font-mono text-xs text-primary">
            Payment Methods
          </span>

          <h2 className="mt-5 font-mono text-2xl font-medium leading-tight text-white md:text-[32px]">
            <span className="text-primary">10+ Payment Methods Available</span>
            <br />
            For International User and Local Users
          </h2>
          <p className="mt-5 max-w-3xl font-geist text-base leading-6 text-white/80">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
            Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every
            transaction is verified through Pay Station and EPS gateways.
          </p>
          <Button
            size="lg"
            className="h-14 w-full mt-6 min-w-[206px] gap-2 rounded-xl border border-[#FE6511]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-6  font-semibold text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
          >
            Create An Account
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
      <PaymentMethods />
    </section>
  );
}
